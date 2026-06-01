# geo-terrain-3d

geo-terrain-3d is a three.js based geographic visualization library.

## Features

- 🌏 3D Terrain Rendering using [three.js](https://threejs.org/) and React Three Fiber
- 🗺️ Real-time position and zoom selection
- 📏 Accurate area calculation in km² for the current view
- 📍 Mongolian landscape presets (Khuiten Peak, Otgontenger, Khorgo Volcano, etc.)
- 🤖 Automatic terrain type classification via Gemini AI (if API key provided)
- 🛰️ High-resolution terrain and satellite imagery (with MapTiler API)
- 💡 Sleek, modern UI with smooth transitions

## Getting Started

![preview](./public/image_v2.png)

### Installation

1. Install dependencies:
    ```bash
    pnpm install
    ```

2. Set up environment variables:
    - Create a `.env` file at the root:
      ```
      VITE_MAPTILER_API_KEY=your_maptiler_key_here
      ```

### Running the Development Server

```bash
pnpm run dev
```

## Usage

- Change the location using the latitude/longitude inputs or by selecting a preset.
- Adjust the zoom level for detail and area size.
- Open "Configuration" to set zoom or view tech specs.
- If you provide a Gemini API key, the app will suggest a terrain type for your location.
- For full 3D terrain and satellite rendering, you must provide a MapTiler API key.

## Configuration

- **VITE_MAPTILER_API_KEY**: Required for maps/terrain
- **GEMINI_API_KEY**: (Optional) For AI terrain description (Gemini model)

## Tech Stack

- [Three.js](https://threejs.org/)
- [React Three Fiber](https://docs.pmnd.rs/react-three-fiber)
- [React](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [Lucide Icons](https://lucide.dev/)
- [Google GenAI (Gemini)](https://ai.google.dev/)

## Acknowledgments

- MapTiler for high-res geographic data
- Google Gemini for LLM-driven terrain classification
