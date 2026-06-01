import React, { useState, Suspense, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Sky, Environment } from '@react-three/drei';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Search, Layers, Settings2, Info, Mountain, Waves, Landmark, Map as MapIcon, Activity, TreePine, X } from 'lucide-react';
import { TerrainMesh } from './components/TerrainMesh';
import { MapSelector } from './components/MapSelector';
import { GoogleGenAI } from "@google/genai";

// Presets
const PRESETS = [
  { name: 'Khuiten Peak', lat: 49.1461, lon: 87.8181, zoom: 12, icon: Mountain },
  { name: 'Otgontenger', lat: 47.6128, lon: 97.5514, zoom: 12, icon: Mountain },
  { name: 'Khorgo Volcano', lat: 48.1883, lon: 99.8519, zoom: 13, icon: Mountain },
  { name: 'Terelj Park', lat: 47.9077, lon: 107.4241, zoom: 14, icon: Landmark },
  { name: 'Khuvsgul Lake', lat: 51.0000, lon: 100.5000, zoom: 10, icon: Waves },
];

export default function App() {
  const [lat, setLat] = useState(PRESETS[0].lat);
  const [lon, setLon] = useState(PRESETS[0].lon);
  const [zoom, setZoom] = useState(PRESETS[0].zoom);
  const [inputLat, setInputLat] = useState(PRESETS[0].lat.toString());
  const [inputLon, setInputLon] = useState(PRESETS[0].lon.toString());
  const [showSettings, setShowSettings] = useState(false);
  const [showMap, setShowMap] = useState(false);
  const [terrainType, setTerrainType] = useState<string | null>(null);
  const [isClassifying, setIsClassifying] = useState(false);

  const reduce = useReducedMotion();

  const apiKey = import.meta.env.VITE_MAPTILER_API_KEY || '';
  const geminiKey = process.env.GEMINI_API_KEY;

  // Calculate approximate area in km²
  const earthCircumference = 40075;
  const tileSideAtEquator = earthCircumference / Math.pow(2, zoom);
  const tileSideAtLat = tileSideAtEquator * Math.cos((lat * Math.PI) / 180);
  const areaSqKm = (tileSideAtLat * tileSideAtLat).toFixed(2);

  useEffect(() => {
    const classifyTerrain = async () => {
      if (!geminiKey) return;
      setIsClassifying(true);
      try {
        const ai = new GoogleGenAI({ apiKey: geminiKey });
        const response = await ai.models.generateContent({
          model: "gemini-3-flash-preview",
          contents: `Classify the terrain type at coordinates Latitude: ${lat}, Longitude: ${lon}.
          Return ONLY a single word or short phrase (e.g., "Steppe", "Alpine Forest", "Gobi Desert", "Glacier", "Taiga").
          Focus on Mongolian geography if relevant.`,
        });
        setTerrainType(response.text?.trim() || "Unknown");
      } catch (err) {
        console.error("Classification failed:", err);
        setTerrainType("Unknown");
      } finally {
        setIsClassifying(false);
      }
    };

    const timeoutId = setTimeout(classifyTerrain, 1000);
    return () => clearTimeout(timeoutId);
  }, [lat, lon, geminiKey]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const newLat = parseFloat(inputLat);
    const newLon = parseFloat(inputLon);
    if (!isNaN(newLat) && !isNaN(newLon)) {
      setLat(newLat);
      setLon(newLon);
    }
  };

  const applyPreset = (p: typeof PRESETS[0]) => {
    setLat(p.lat);
    setLon(p.lon);
    setZoom(p.zoom);
    setInputLat(p.lat.toString());
    setInputLon(p.lon.toString());
  };

  // Surface tiers: chrome (always present) vs. overlay (transient)
  const chrome = 'bg-surface-1/70 backdrop-blur-md border border-line-soft shadow-1';

  return (
    <div className="relative w-full h-screen bg-base text-ink font-sans overflow-hidden">
      {/* 3D Canvas — z 0 */}
      <div className="absolute inset-0 z-0">
        <Canvas shadows>
          <PerspectiveCamera makeDefault position={[0, 60, 120]} fov={50} />
          <OrbitControls
            enableDamping
            dampingFactor={0.05}
            maxPolarAngle={Math.PI / 2.1}
            minDistance={10}
            maxDistance={400}
          />

          <Suspense fallback={null}>
            <TerrainMesh lat={lat} lon={lon} zoom={zoom} apiKey={apiKey} />
            <Sky distance={450000} sunPosition={[0, 1, 0]} inclination={0} azimuth={0.25} />
            <Environment preset="night" />
          </Suspense>

          <ambientLight intensity={0.4} />
          <pointLight position={[100, 100, 100]} intensity={1} />
          <directionalLight
            position={[50, 100, 50]}
            intensity={1.5}
            castShadow
          />
        </Canvas>
      </div>

      {/* UI Overlay — chrome z 10 */}
      <div className="relative z-10 p-4 md:p-6 flex flex-col h-full pointer-events-none">
        {/* Header */}
        <header className="flex justify-between items-start gap-3">
          {/* Live area readout */}
          <motion.div
            initial={reduce ? false : { opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className={`${chrome} px-4 py-3.5 rounded-xl pointer-events-auto`}
          >
            <h1 className="text-h1 font-bold flex items-baseline gap-2">
              <Layers className="w-5 h-5 self-center text-signal" />
              <span className="text-signal tabular-nums">{areaSqKm}</span>
              <span className="text-caption font-mono text-ink-faint">KM²</span>
            </h1>
            <p className="text-overline font-mono uppercase text-ink-faint mt-1.5">
              Current rendering area
            </p>
          </motion.div>

          <div className="flex flex-wrap justify-end gap-3 md:gap-4 items-start">
            {/* Location analysis */}
            <motion.div
              initial={reduce ? false : { opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className={`${chrome} px-4 py-3.5 rounded-xl pointer-events-auto min-w-[200px] hidden sm:block`}
            >
              <div className="flex items-center gap-2 mb-3.5">
                <Activity className="w-3.5 h-3.5 text-signal" />
                <span className="text-overline font-mono uppercase text-ink-faint">Location analysis</span>
              </div>

              <div className="space-y-3">
                <div>
                  <div className="text-overline font-mono uppercase text-ink-faint mb-1.5">Coordinates</div>
                  <div className="text-label font-mono text-signal tabular-nums">
                    {lat.toFixed(4)}°N, {lon.toFixed(4)}°E
                  </div>
                </div>

                <div>
                  <div className="text-overline font-mono uppercase text-ink-faint mb-1.5">Terrain type</div>
                  <div className="flex items-center gap-2 h-5">
                    {isClassifying ? (
                      <div className="flex gap-1" aria-label="Classifying terrain">
                        <div className="w-1 h-1 bg-terrain rounded-full animate-bounce" />
                        <div className="w-1 h-1 bg-terrain rounded-full animate-bounce [animation-delay:0.2s]" />
                        <div className="w-1 h-1 bg-terrain rounded-full animate-bounce [animation-delay:0.4s]" />
                      </div>
                    ) : (
                      <div className="text-label font-medium flex items-center gap-1.5">
                        <TreePine className="w-3.5 h-3.5 text-terrain" />
                        {terrainType || "Analyzing..."}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>

            <div className="flex gap-2 pointer-events-auto">
              <div className="relative">
                <button
                  onClick={() => setShowMap(!showMap)}
                  aria-label="Toggle location map"
                  aria-pressed={showMap}
                  className={`p-3 rounded-lg border transition-colors active:scale-95 ${
                    showMap
                      ? 'bg-signal text-signal-ink border-signal'
                      : `${chrome} text-ink hover:bg-surface-2/70`
                  }`}
                >
                  <MapIcon className="w-5 h-5" />
                </button>

                <AnimatePresence>
                  {showMap && (
                    <motion.div
                      initial={reduce ? false : { opacity: 0, scale: 0.96, y: 8 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 8 }}
                      transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute top-full right-0 mt-2 w-72 h-72 bg-surface-2/85 backdrop-blur-xl border border-line rounded-2xl p-2 z-30 shadow-overlay"
                    >
                      <MapSelector
                        lat={lat}
                        lon={lon}
                        onChange={(newLat, newLon) => {
                          setLat(newLat);
                          setLon(newLon);
                          setInputLat(newLat.toFixed(4));
                          setInputLon(newLon.toFixed(4));
                        }}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <button
                onClick={() => setShowSettings(!showSettings)}
                aria-label="Toggle settings"
                aria-pressed={showSettings}
                className={`p-3 rounded-lg text-ink hover:bg-surface-2/70 transition-colors active:scale-95 ${chrome}`}
              >
                <Settings2 className="w-5 h-5" />
              </button>
            </div>
          </div>
        </header>

        {/* Presets — vertical rail on desktop, horizontal scroll strip on mobile */}
        <nav aria-label="Destinations" className="mt-6 pointer-events-auto w-full md:w-fit">
          <div className="text-overline font-mono uppercase text-ink-faint mb-2 px-1">
            Destinations
          </div>
          <div className="flex flex-row md:flex-col gap-1.5 overflow-x-auto md:overflow-visible no-scrollbar -mx-4 px-4 md:mx-0 md:px-0">
            {PRESETS.map((p, i) => {
              const active = lat === p.lat && lon === p.lon;
              return (
                <motion.button
                  key={p.name}
                  initial={reduce ? false : { opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: reduce ? 0 : i * 0.05 }}
                  onClick={() => applyPreset(p)}
                  aria-pressed={active}
                  className={`flex items-center gap-2 px-3 py-2.5 rounded-lg border transition-colors text-caption font-medium whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-signal border-signal text-signal-ink'
                      : 'bg-surface-1/60 border-line-soft text-ink-muted hover:bg-surface-2/70 hover:text-ink'
                  }`}
                >
                  <p.icon className="w-3.5 h-3.5" />
                  {p.name}
                </motion.button>
              );
            })}
          </div>
        </nav>

        {/* Main controls — corner-balanced HUD floor: search centered, telemetry to the right */}
        <div className="mt-auto grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-end gap-x-4 gap-y-5">
          {/* spacer keeps the primary action optically centered on desktop */}
          <div className="hidden md:block" aria-hidden="true" />

          {/* center: the primary action */}
          <div className="flex flex-col items-center gap-4">
            {!apiKey && (
              <motion.div
                initial={reduce ? false : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className={`${chrome} px-5 py-4 rounded-xl max-w-md text-center pointer-events-auto`}
              >
                <Info className="w-5 h-5 mx-auto mb-2 text-signal" />
                <p className="text-body font-semibold">MapTiler integration ready</p>
                <p className="text-caption text-ink-muted mt-1 leading-relaxed">
                  Add your <span className="text-signal font-mono">VITE_MAPTILER_API_KEY</span> to load high-resolution 3D terrain and satellite imagery.
                </p>
              </motion.div>
            )}

            <motion.form
              onSubmit={handleSearch}
              aria-label="Jump to coordinates"
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-stretch gap-2 bg-surface-1/70 backdrop-blur-md border border-line-soft p-2 rounded-xl pointer-events-auto shadow-1"
            >
              <label className="flex items-center gap-2 pl-3 pr-3 border-r border-line-soft">
                <span className="text-overline font-mono uppercase text-ink-faint">Lat</span>
                <input
                  type="text"
                  value={inputLat}
                  onChange={(e) => setInputLat(e.target.value)}
                  className="bg-transparent border-none text-label w-16 sm:w-20 font-mono text-signal tabular-nums rounded-sm"
                />
              </label>
              <label className="flex items-center gap-2 px-3">
                <span className="text-overline font-mono uppercase text-ink-faint">Lon</span>
                <input
                  type="text"
                  value={inputLon}
                  onChange={(e) => setInputLon(e.target.value)}
                  className="bg-transparent border-none text-label w-16 sm:w-20 font-mono text-signal tabular-nums rounded-sm"
                />
              </label>
              <button
                type="submit"
                className="flex items-center gap-2 bg-signal hover:bg-signal-strong text-signal-ink px-5 py-3 rounded-lg font-semibold text-overline uppercase transition-colors active:scale-95"
              >
                <Search className="w-3.5 h-3.5" />
                Search
              </button>
            </motion.form>
          </div>

          {/* right: passive telemetry, anchored to the corner */}
          <div className="flex justify-center md:justify-end pointer-events-none">
            <div className="flex gap-5 text-overline font-mono uppercase text-ink-faint tabular-nums bg-surface-1/50 backdrop-blur-sm px-4 py-1.5 rounded-full border border-line-soft pointer-events-auto">
              <span className="flex items-center gap-1.5"><Layers className="w-3 h-3 text-signal" /> Z {zoom}</span>
              <span>Res 512px</span>
              <span>Terrain-RGB</span>
            </div>
          </div>
        </div>
      </div>

      {/* Settings drawer — z 20 */}
      <AnimatePresence>
        {showSettings && (
          <motion.div
            role="dialog"
            aria-label="Configuration"
            initial={reduce ? false : { x: '100%' }}
            animate={{ x: 0 }}
            exit={reduce ? { opacity: 0 } : { x: '100%' }}
            transition={reduce ? { duration: 0 } : { type: 'spring', damping: 32, stiffness: 220 }}
            className="absolute top-0 right-0 w-full sm:w-80 h-full bg-surface-2/90 backdrop-blur-xl border-l border-line z-20 p-6 md:p-8 flex flex-col gap-8 shadow-overlay"
          >
            <div className="flex justify-between items-center">
              <h2 className="text-h2 font-bold flex items-center gap-2">
                <Settings2 className="w-5 h-5 text-signal" />
                Configuration
              </h2>
              <button
                onClick={() => setShowSettings(false)}
                aria-label="Close settings"
                className="p-1.5 rounded-lg text-ink-faint hover:text-ink hover:bg-surface-1/70 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-8">
              <section>
                <div className="flex justify-between items-end mb-4">
                  <label htmlFor="zoom-detail" className="text-overline font-mono uppercase text-ink-faint">
                    Detail level (zoom)
                  </label>
                  <span className="text-signal font-mono text-label tabular-nums">{zoom}</span>
                </div>
                <input
                  id="zoom-detail"
                  type="range"
                  min="1"
                  max="16"
                  step="1"
                  value={zoom}
                  onChange={(e) => setZoom(parseInt(e.target.value))}
                  className="w-full h-1 bg-line-soft rounded-lg appearance-none cursor-pointer"
                />
                <p className="text-caption text-ink-faint mt-3 leading-relaxed">
                  Higher zoom levels provide more detail but cover a smaller geographic area.
                </p>
              </section>

              <div className="h-px bg-line-soft" />

              <section className="p-5 rounded-xl bg-surface-1/50 border border-line-soft">
                <h3 className="text-overline font-mono font-semibold uppercase mb-3.5 flex items-center gap-2 text-signal">
                  <Info className="w-3.5 h-3.5" />
                  Technical specs
                </h3>
                <ul className="space-y-2.5 text-caption font-mono text-ink-muted tabular-nums">
                  <li className="flex justify-between"><span>Engine</span> <span className="text-ink">Three.js</span></li>
                  <li className="flex justify-between"><span>Renderer</span> <span className="text-ink">WebGL 2.0</span></li>
                  <li className="flex justify-between"><span>Geometry</span> <span className="text-ink">262k verts</span></li>
                  <li className="flex justify-between"><span>Source</span> <span className="text-ink">Terrain-RGB</span></li>
                </ul>
              </section>
            </div>

            <div className="mt-auto pt-8 border-t border-line-soft text-overline font-mono uppercase text-ink-faint text-center">
              Precision Mapping v1.0
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Background atmosphere */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-signal/5 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-1/3 bg-gradient-to-t from-base/80 to-transparent" />
      </div>
    </div>
  );
}
