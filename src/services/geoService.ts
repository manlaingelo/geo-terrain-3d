import * as THREE from 'three';

export interface GeoOptions {
  unitsPerMeter?: number;
}

export interface TileCoords {
  x: number;
  y: number;
  z: number;
}

export class GeoUtils {
  static lonLatToTile(lon: number, lat: number, zoom: number): TileCoords {
    const n = Math.pow(2, zoom);
    const x = Math.floor(((lon + 180) / 360) * n);
    const latRad = (lat * Math.PI) / 180;
    const y = Math.floor(
      ((1 - Math.log(Math.tan(latRad) + 1 / Math.cos(latRad)) / Math.PI) / 2) * n
    );
    return { x, y, z: zoom };
  }

  static tileToLonLat(x: number, y: number, z: number): [number, number] {
    const n = Math.pow(2, z);
    const lon = (x / n) * 360 - 180;
    const latRad = Math.atan(Math.sinh(Math.PI * (1 - (2 * y) / n)));
    const lat = (latRad * 180) / Math.PI;
    return [lon, lat];
  }

  /**
   * Decodes Mapbox Terrain-RGB or MapTiler Terrain-RGB
   * height = -10000 + ((R * 256 * 256 + G * 256 + B) * 0.1)
   */
  static decodeHeight(r: number, g: number, b: number): number {
    return -10000 + (r * 256 * 256 + g * 256 + b) * 0.1;
  }

  /**
   * Decodes Nextzen Terrarium
   * height = (R * 256 + G + B / 256) - 32768
   */
  static decodeTerrariumHeight(r: number, g: number, b: number): number {
    return r * 256 + g + b / 256 - 32768;
  }
}

export class TerrainLoader {
  private apiKey: string;

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  async fetchTileImage(x: number, y: number, z: number, type: 'satellite' | 'terrain-rgb'): Promise<HTMLImageElement> {
    const url = type === 'satellite'
      ? `https://api.maptiler.com/tiles/satellite-v2/${z}/${x}/${y}.jpg?key=${this.apiKey}`
      : `https://api.maptiler.com/tiles/terrain-rgb-v2/${z}/${x}/${y}.png?key=${this.apiKey}`;

    return new Promise((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = 'Anonymous';
      img.onload = () => resolve(img);
      img.onerror = (e) => reject(e);
      img.src = url;
    });
  }

  async getTerrainData(x: number, y: number, z: number): Promise<Float32Array> {
    const img = await this.fetchTileImage(x, y, z, 'terrain-rgb');
    const canvas = document.createElement('canvas');
    canvas.width = img.width;
    canvas.height = img.height;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Could not get canvas context');
    ctx.drawImage(img, 0, 0);
    const imageData = ctx.getImageData(0, 0, img.width, img.height);
    const data = imageData.data;
    const heights = new Float32Array(img.width * img.height);

    for (let i = 0; i < data.length; i += 4) {
      heights[i / 4] = GeoUtils.decodeHeight(data[i], data[i + 1], data[i + 2]);
    }

    return heights;
  }
}
