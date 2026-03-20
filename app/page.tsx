import MapViewer from "../components/map/MapViewer";

export default function Home() {
  return (
    <main className="w-full h-full absolute inset-0">
      <MapViewer />
      
      {/* We will layer the UI (title, buttons, overlays) directly over the map right here in future steps */}
      <div className="absolute top-6 left-6 z-10 pointer-events-none">
        <h1 className="text-4xl font-bold tracking-tight text-white drop-shadow-md">
          Ghat<span className="text-app-blue">Checkpoint</span>.
        </h1>
      </div>
    </main>
  );
}