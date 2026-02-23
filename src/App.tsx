import React, { useState, Suspense, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Sky, Stars, Environment } from '@react-three/drei';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Search, Layers, Settings2, Info, Compass, Mountain, Waves, Landmark, Map as MapIcon, Activity, Wind, TreePine, Sun } from 'lucide-react';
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

  return (
    <div className="relative w-full h-screen bg-[#050505] text-white font-sans overflow-hidden">
      {/* 3D Canvas */}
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

      {/* UI Overlay */}
      <div className="relative z-10 p-6 flex flex-col h-full pointer-events-none">
        {/* Header */}
        <header className="flex justify-between items-start">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-black/40 backdrop-blur-xl border border-white/10 p-4 rounded-2xl pointer-events-auto"
          >
            <h1 className="text-2xl font-bold tracking-tighter flex items-center gap-2">
              <Layers className="w-6 h-6 text-emerald-400" />
              {areaSqKm} <span className="text-emerald-400/50 italic text-lg">KM²</span>
            </h1>
            <p className="text-[10px] text-white/50 font-mono uppercase tracking-[0.3em] mt-1">
              Current Rendering Area
            </p>
          </motion.div>

          <div className="flex gap-4 items-start">
            {/* Location Info Panel */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-black/40 backdrop-blur-xl border border-white/10 p-4 rounded-2xl pointer-events-auto min-w-[200px]"
            >
              <div className="flex items-center gap-2 mb-3">
                <Activity className="w-4 h-4 text-emerald-400" />
                <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest">Location Analysis</span>
              </div>
              
              <div className="space-y-3">
                <div>
                  <div className="text-[9px] text-white/30 uppercase mb-1">Coordinates</div>
                  <div className="text-xs font-mono text-emerald-400">
                    {lat.toFixed(4)}°N, {lon.toFixed(4)}°E
                  </div>
                </div>

                <div>
                  <div className="text-[9px] text-white/30 uppercase mb-1">Terrain Type</div>
                  <div className="flex items-center gap-2">
                    {isClassifying ? (
                      <div className="flex gap-1">
                        <div className="w-1 h-1 bg-emerald-400 rounded-full animate-bounce" />
                        <div className="w-1 h-1 bg-emerald-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                        <div className="w-1 h-1 bg-emerald-400 rounded-full animate-bounce [animation-delay:0.4s]" />
                      </div>
                    ) : (
                      <div className="text-xs font-medium flex items-center gap-1.5">
                        <TreePine className="w-3 h-3 text-emerald-400" />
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
                  className={`p-3 backdrop-blur-xl border border-white/10 rounded-xl transition-all active:scale-90 ${
                    showMap ? 'bg-emerald-500 text-black border-emerald-400' : 'bg-black/40 text-white hover:bg-white/10'
                  }`}
                >
                  <MapIcon className="w-5 h-5" />
                </button>

                <AnimatePresence>
                  {showMap && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9, y: 10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.9, y: 10 }}
                      className="absolute top-full right-0 mt-2 w-72 h-72 bg-black/80 backdrop-blur-2xl border border-white/10 rounded-2xl p-2 z-50 shadow-2xl"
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
                className="p-3 bg-black/40 backdrop-blur-xl border border-white/10 rounded-xl hover:bg-white/10 transition-all active:scale-90"
              >
                <Settings2 className="w-5 h-5" />
              </button>
            </div>
          </div>
        </header>

        {/* Presets Sidebar */}
        <div className="mt-8 flex flex-col gap-1.5 pointer-events-auto w-fit">
          <div className="text-[9px] font-mono text-white/30 uppercase tracking-[0.2em] mb-2 px-2">
            Destinations
          </div>
          {PRESETS.map((p, i) => (
            <motion.button
              key={p.name}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => applyPreset(p)}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg border transition-all text-[11px] font-medium whitespace-nowrap ${
                lat === p.lat && lon === p.lon 
                ? 'bg-emerald-500 border-emerald-400 text-black shadow-[0_0_15px_rgba(16,185,129,0.2)]' 
                : 'bg-black/20 border-white/5 hover:bg-white/5 text-white/50 hover:text-white'
              }`}
            >
              <p.icon className="w-3.5 h-3.5" />
              {p.name}
            </motion.button>
          ))}
        </div>

        {/* Main Controls */}
        <div className="mt-auto flex flex-col gap-6 items-center">
          {!apiKey && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-200 p-4 rounded-2xl backdrop-blur-xl max-w-md text-center pointer-events-auto"
            >
              <Info className="w-5 h-5 mx-auto mb-2 text-emerald-400" />
              <p className="text-sm font-semibold">MapTiler Integration Ready</p>
              <p className="text-[11px] opacity-70 mt-1 leading-relaxed">
                Add your <span className="text-emerald-400 font-mono">VITE_MAPTILER_API_KEY</span> to see high-resolution 3D terrain and satellite imagery.
              </p>
            </motion.div>
          )}

          <div className="flex flex-col items-center gap-4">
            <motion.form 
              onSubmit={handleSearch}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex gap-2 bg-black/40 backdrop-blur-xl border border-white/10 p-2 rounded-2xl pointer-events-auto shadow-2xl"
            >
              <div className="flex items-center gap-2 px-4 border-r border-white/10">
                <span className="text-[10px] font-mono text-white/30">LAT</span>
                <input 
                  type="text" 
                  value={inputLat}
                  onChange={(e) => setInputLat(e.target.value)}
                  className="bg-transparent border-none outline-none text-sm w-20 font-mono text-emerald-400"
                />
              </div>
              <div className="flex items-center gap-2 px-4">
                <span className="text-[10px] font-mono text-white/30">LON</span>
                <input 
                  type="text" 
                  value={inputLon}
                  onChange={(e) => setInputLon(e.target.value)}
                  className="bg-transparent border-none outline-none text-sm w-20 font-mono text-emerald-400"
                />
              </div>
              <button 
                type="submit"
                className="bg-emerald-500 hover:bg-emerald-400 text-black px-6 py-3 rounded-xl font-bold text-xs uppercase tracking-widest transition-all active:scale-95 shadow-lg shadow-emerald-500/20"
              >
                Search
              </button>
            </motion.form>

            <div className="flex gap-6 text-[10px] font-mono text-white/40 uppercase tracking-[0.3em] bg-black/20 px-4 py-1 rounded-full border border-white/5">
              <span className="flex items-center gap-1"><Layers className="w-3 h-3" /> Z:{zoom}</span>
              <span>RES: 512px</span>
              <span>MODE: TERRAIN-RGB</span>
            </div>
          </div>
        </div>
      </div>

      {/* Settings Sidebar */}
      <AnimatePresence>
        {showSettings && (
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 200 }}
            className="absolute top-0 right-0 w-80 h-full bg-black/80 backdrop-blur-3xl border-l border-white/10 z-20 p-8 flex flex-col gap-8 shadow-[-20px_0_50px_rgba(0,0,0,0.5)]"
          >
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold tracking-tight flex items-center gap-2">
                <Settings2 className="w-5 h-5 text-emerald-400" />
                Configuration
              </h2>
              <button 
                onClick={() => setShowSettings(false)}
                className="text-white/30 hover:text-white transition-colors"
              >
                ✕
              </button>
            </div>

            <div className="space-y-8">
              <section>
                <div className="flex justify-between items-end mb-4">
                  <label className="text-[10px] font-mono text-white/40 uppercase tracking-widest">
                    Detail Level (Zoom)
                  </label>
                  <span className="text-emerald-400 font-mono text-xs">{zoom}</span>
                </div>
                <input 
                  type="range" 
                  min="1" 
                  max="16" 
                  step="1"
                  value={zoom}
                  onChange={(e) => setZoom(parseInt(e.target.value))}
                  className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                />
                <p className="text-[9px] text-white/30 mt-2 leading-relaxed">
                  Higher zoom levels provide more detail but cover a smaller geographic area.
                </p>
              </section>

              <div className="h-px bg-white/10" />

              <section className="p-5 rounded-2xl bg-emerald-500/5 border border-emerald-500/10">
                <h3 className="text-xs font-bold uppercase tracking-widest mb-3 flex items-center gap-2 text-emerald-400">
                  <Info className="w-3 h-3" />
                  Technical Specs
                </h3>
                <ul className="space-y-2 text-[11px] text-white/60 font-mono">
                  <li className="flex justify-between"><span>Engine</span> <span className="text-white">Three.js</span></li>
                  <li className="flex justify-between"><span>Renderer</span> <span className="text-white">WebGL 2.0</span></li>
                  <li className="flex justify-between"><span>Geometry</span> <span className="text-white">262k Verts</span></li>
                  <li className="flex justify-between"><span>Source</span> <span className="text-white">Terrain-RGB</span></li>
                </ul>
              </section>

              {/* <section>
                <a 
                  href="https://github.com/w3reality/three-geo" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-white/5 border border-white/10 text-xs font-medium hover:bg-white/10 transition-colors"
                >
                  <Github className="w-4 h-4" />
                  View Original Repo
                </a>
              </section> */}
            </div>

            <div className="mt-auto pt-8 border-t border-white/10 text-[9px] font-mono text-white/20 text-center uppercase tracking-[0.4em]">
              Precision Mapping v1.0
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Background Atmosphere */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-emerald-500/5 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-black to-transparent" />
      </div>
    </div>
  );
}
