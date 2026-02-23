import React, { useRef, useMemo, useEffect, useState } from 'react';
import * as THREE from 'three';
import { useLoader } from '@react-three/fiber';
import { TerrainLoader, GeoUtils } from '../services/geoService';

interface TerrainMeshProps {
  lat: number;
  lon: number;
  zoom: number;
  apiKey: string;
}

export const TerrainMesh: React.FC<TerrainMeshProps> = ({ lat, lon, zoom, apiKey }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const [heightData, setHeightData] = useState<Float32Array | null>(null);
  const [texture, setTexture] = useState<THREE.Texture | null>(null);
  const [loading, setLoading] = useState(false);

  const loader = useMemo(() => new TerrainLoader(apiKey), [apiKey]);

  useEffect(() => {
    let active = true;
    const load = async () => {
      if (!apiKey) return;
      setLoading(true);
      try {
        const coords = GeoUtils.lonLatToTile(lon, lat, zoom);
        
        // Load terrain and satellite in parallel
        const [heights, img] = await Promise.all([
          loader.getTerrainData(coords.x, coords.y, coords.z),
          loader.fetchTileImage(coords.x, coords.y, coords.z, 'satellite')
        ]);

        if (!active) return;

        const tex = new THREE.Texture(img);
        tex.needsUpdate = true;
        setTexture(tex);
        setHeightData(heights);
      } catch (err) {
        console.error('Failed to load terrain data:', err);
      } finally {
        if (active) setLoading(false);
      }
    };

    load();
    return () => { active = false; };
  }, [lat, lon, zoom, apiKey, loader]);

  const geometry = useMemo(() => {
    if (!heightData) return null;
    
    // 512x512 is standard tile size
    const size = 512;
    const geo = new THREE.PlaneGeometry(100, 100, size - 1, size - 1);
    const vertices = geo.attributes.position.array as Float32Array;

    // Scale factor for elevation to make it look "right"
    // Dynamically adjust based on zoom: higher zoom = more exaggeration
    // Zoom 12 is baseline (0.01). 
    const elevationScale = 0.03 * Math.pow(1.15, zoom - 12); 

    for (let i = 0; i < vertices.length; i += 3) {
      const xIdx = Math.floor(((vertices[i] + 50) / 100) * (size - 1));
      const yIdx = Math.floor(((50 - vertices[i + 1]) / 100) * (size - 1));
      const heightIdx = yIdx * size + xIdx;
      
      if (heightData[heightIdx] !== undefined) {
        vertices[i + 2] = heightData[heightIdx] * elevationScale;
      }
    }

    geo.computeVertexNormals();
    return geo;
  }, [heightData]);

  if (!geometry || !texture) return null;

  return (
    <mesh ref={meshRef} geometry={geometry} rotation={[-Math.PI / 2, 0, 0]}>
      <meshStandardMaterial map={texture} />
    </mesh>
  );
};
