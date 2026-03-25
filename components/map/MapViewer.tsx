// /* eslint-disable @next/next/no-img-element */
// "use client";

// import { useState, useRef, useMemo } from 'react';
// import Map, { Marker, MapRef, Source, Layer, LineLayerSpecification } from 'react-map-gl/maplibre';
// import 'maplibre-gl/dist/maplibre-gl.css';
// // Add this near your other Shadcn UI imports
// import {
//   Carousel,
//   CarouselContent,
//   CarouselItem,
//   CarouselNext,
//   CarouselPrevious,
// } from "@/components/ui/carousel";

// import {
//   Sheet,
//   SheetContent,
//   SheetHeader,
//   SheetTitle,
//   SheetDescription,
// } from "@/components/ui/sheet";
// import { AdventureLocation, ADVENTURES } from '../../data/adventures';

// const HUB_COORDINATES = [73.9130967700188, 18.567844687590593]; 

// export default function MapViewer() {
//   const mapRef = useRef<MapRef>(null);
  
//   // Track active states
//   const [selectedAdventure, setSelectedAdventure] = useState<AdventureLocation | null>(null);
//   const [activeFilter, setActiveFilter] = useState<'all' | 'trek' | 'ride'>('all');

//   const [viewState, setViewState] = useState({
//     longitude: HUB_COORDINATES[0], 
//     latitude: HUB_COORDINATES[1], 
//     zoom: 7.5, 
//     pitch: 45, 
//     bearing: 0
//   });

//   const handleMarkerClick = (adv: AdventureLocation) => {
//     // Map Choreography: Push the center to the left on desktop
//     const isDesktop = window.innerWidth >= 640;

//     mapRef.current?.flyTo({
//       center: [adv.coordinates[0], adv.coordinates[1]],
//       zoom: 12,
//       pitch: 60, 
//       padding: { right: isDesktop ? 400 : 0 }, 
//       duration: 2000, 
//     });

//     setSelectedAdventure(adv);
//   };

//   // Filter the route lines based on active filter
//   const routeData = useMemo(() => {
//     const filtered = activeFilter === 'all' 
//       ? ADVENTURES 
//       : ADVENTURES.filter(adv => adv.type === activeFilter);

//     return {
//       type: 'FeatureCollection',
//       features: filtered.map((adv) => ({
//         type: 'Feature',
//         geometry: {
//           type: 'LineString',
//           coordinates: [HUB_COORDINATES, adv.coordinates]
//         }
//       }))
//     };
//   }, [activeFilter]);

//   const routeLayerStyle: LineLayerSpecification = {
//     id: 'hub-routes',
//     type: 'line',
//     source: 'routes',
//     layout: {
//       'line-join': 'round',
//       'line-cap': 'round'
//     },
//     paint: {
//       'line-color': '#9CC6DB', 
//       'line-width': 2,
//       'line-dasharray': [2, 4], 
//       'line-opacity': 0.6
//     }
//   };

//   // Filter the markers based on active filter
//   const filteredAdventures = activeFilter === 'all' 
//     ? ADVENTURES 
//     : ADVENTURES.filter(adv => adv.type === activeFilter);

//   return (
//     <div className="w-full h-full relative bg-app-black">
//       <Map
//         ref={mapRef}
//         {...viewState}
//         onMove={evt => setViewState(evt.viewState)}
//         mapStyle="https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json"
//         style={{ width: '100%', height: '100%' }}
//         attributionControl={false}
//       >
// {/* Render the Route Lines under the markers */}
//         {/* @ts-expect-error - GeoJSON types can be finicky in strict mode */}
//         <Source id="routes" type="geojson" data={routeData}>
//           <Layer {...routeLayerStyle} />
//         </Source>

//         <Marker longitude={HUB_COORDINATES[0]} latitude={HUB_COORDINATES[1]} anchor="center">
//           <div className="w-4 h-4 bg-white rounded-full border-4 border-app-black shadow-[0_0_20px_rgba(255,255,255,0.8)] z-50 animate-pulse" />
//         </Marker>

//         {filteredAdventures.map((adv) => (
//           <Marker 
//             key={adv.id}
//             longitude={adv.coordinates[0]} 
//             latitude={adv.coordinates[1]}
//             anchor="bottom"
//             onClick={(e) => {
//               e.originalEvent.stopPropagation();
//               handleMarkerClick(adv);
//             }}
//           >
//             <div className="relative group cursor-pointer">
//               <div className="w-5 h-5 bg-app-blue rounded-full border-2 border-app-black shadow-[0_0_15px_rgba(156,198,219,0.5)] transition-transform duration-300 group-hover:scale-125 group-hover:bg-white" />
//               <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 hidden group-hover:block whitespace-nowrap bg-zinc-900 text-white text-xs px-2 py-1 rounded shadow-lg pointer-events-none">
//                 {adv.title}
//               </div>
//             </div>
//           </Marker>
//         ))}
//       </Map>

// {selectedAdventure && (
//         <div className="absolute top-4 right-4 bottom-24 w-full max-w-md z-40 flex flex-col pointer-events-none">
//           {/* The pointer-events-auto allows the card to be clicked, 
//             while the wrapper above lets clicks pass through the empty space around it.
//           */}
//           <div className="flex-1 bg-zinc-900/80 backdrop-blur-xl border border-zinc-700/50 rounded-2xl shadow-2xl overflow-hidden flex flex-col pointer-events-auto transition-all duration-500 animate-in slide-in-from-right-8 fade-in">
            
//             {/* Header / Image Area */}
//             <div className="relative h-64 bg-zinc-800">
//               {/* Close Button */}
//               <button 
//                 onClick={() => setSelectedAdventure(null)}
//                 className="absolute top-4 right-4 z-10 w-8 h-8 flex items-center justify-center rounded-full bg-black/50 hover:bg-black/80 text-white backdrop-blur-sm transition-colors"
//               >
//                 ✕
//               </button>

//               {/* Tag */}
//               <div className="absolute top-4 left-4 z-10">
//                 <span className="text-[10px] font-bold uppercase tracking-widest text-black bg-[#9CC6DB] px-3 py-1.5 rounded-full shadow-lg">
//                   {selectedAdventure.type}
//                 </span>
//               </div>

//               {/* Hero Image (Grabs the first image from the array) */}
//               {selectedAdventure.images && selectedAdventure.images.length > 0 ? (
//                 <img 
//                   src={selectedAdventure.images[0]} 
//                   alt={selectedAdventure.title}
//                   className="w-full h-full object-cover"
//                 />
//               ) : (
//                 <div className="w-full h-full bg-zinc-800 flex items-center justify-center text-zinc-600">
//                   No visual intel available.
//                 </div>
//               )}
              
//               {/* Gradient Overlay to make text readable */}
//               <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/90 via-zinc-900/40 to-transparent" />
              
//               <div className="absolute bottom-0 left-0 w-full p-6">
//                 <h2 className="text-3xl font-extrabold text-white tracking-tight leading-tight">
//                   {selectedAdventure.title}
//                 </h2>
//               </div>
//             </div>

//             {/* Scrollable Content Area */}
//             <div className="p-6 flex-1 overflow-y-auto scrollbar-hide space-y-6">
//               <p className="text-[#9CC6DB] font-medium text-sm border-l-2 border-[#9CC6DB] pl-3 italic">
//                 {selectedAdventure.summary}
//               </p>
              
//               <div className="space-y-4">
//                 {selectedAdventure.content.map((paragraph, index) => (
//                   <p key={index} className="text-zinc-300 leading-relaxed text-[15px]">
//                     {paragraph}
//                   </p>
//                 ))}
//               </div>
//             </div>
            
//           </div>
//         </div>
//       )}

//       {/* Floating Mission Control Bar (Added right before the closing div!) */}
//       <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2 bg-app-black/60 backdrop-blur-md p-2 rounded-full border border-zinc-800 shadow-2xl">
//         <button 
//           onClick={() => setActiveFilter('all')}
//           className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${activeFilter === 'all' ? 'bg-white text-app-black' : 'text-zinc-400 hover:text-white'}`}
//         >
//           All Intel
//         </button>
//         <button 
//           onClick={() => setActiveFilter('trek')}
//           className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${activeFilter === 'trek' ? 'bg-app-blue text-app-black' : 'text-zinc-400 hover:text-white'}`}
//         >
//           Treks
//         </button>
//         <button 
//           onClick={() => setActiveFilter('ride')}
//           className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${activeFilter === 'ride' ? 'bg-app-blue text-app-black' : 'text-zinc-400 hover:text-white'}`}
//         >
//           Rides
//         </button>
//       </div>
//     </div>
//   );
// }



"use client";

import { useState, useRef, useMemo } from 'react';
import Map, { Marker, MapRef, Source, Layer, LineLayerSpecification } from 'react-map-gl/maplibre';
import LineLayer from "react-map-gl/maplibre"
import 'maplibre-gl/dist/maplibre-gl.css';
import { AdventureLocation, ADVENTURES } from '../../data/adventures';

// --- CUSTOM SVG ICONS ---
const TrekIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 text-app-black">
    <path d="m8 3 4 8 5-5 5 15H2L8 3z"/>
  </svg>
);

const RideIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 text-app-black">
    <circle cx="5.5" cy="17.5" r="3.5"/><circle cx="18.5" cy="17.5" r="3.5"/><path d="M15 6a1 1 0 1 0 0-2 1 1 0 0 0 0 2zm-3 11.5V14l-3-3 4-3 2 3h2"/>
  </svg>
);

const CrosshairIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
    <circle cx="12" cy="12" r="10"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="M2 12h2"/><path d="M20 12h2"/>
  </svg>
);

// NEW: Icon for the 3D button
const Mountain3DIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
    <path d="M3 20h18L12 4 3 20z"/><path d="M12 10l-4 6h8l-4-6z"/>
  </svg>
);
// ------------------------

const HUB_COORDINATES = [73.9130967700188, 18.567844687590593]; 

export default function MapViewer() {
  const mapRef = useRef<MapRef>(null);
  
  const [selectedAdventure, setSelectedAdventure] = useState<AdventureLocation | null>(null);
  const [activeFilter, setActiveFilter] = useState<'all' | 'trek' | 'ride'>('all');
  const [userLocation, setUserLocation] = useState<[number, number] | null>(null);
  
  // NEW: State to track if 3D mode is active
  const [is3D, setIs3D] = useState(false);

  const [viewState, setViewState] = useState({
    longitude: HUB_COORDINATES[0], 
    latitude: HUB_COORDINATES[1], 
    zoom: 7.5, 
    pitch: 45, 
    bearing: 0
  });

  const handleMarkerClick = (adv: AdventureLocation) => {
    const isDesktop = window.innerWidth >= 640;
    mapRef.current?.flyTo({
      center: [adv.coordinates[0], adv.coordinates[1]],
      zoom: 12,
      // If we are in 3D mode, look up even higher for a dramatic view!
      pitch: is3D ? 70 : 60, 
      padding: { right: isDesktop ? 400 : 0 }, 
      duration: 2000, 
    });
    setSelectedAdventure(adv);
  };

  const handleLocateMe = () => {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { longitude, latitude } = position.coords;
          setUserLocation([longitude, latitude]);
          mapRef.current?.flyTo({
            center: [longitude, latitude],
            zoom: 13,
            pitch: is3D ? 70 : 45,
            duration: 2500,
          });
        },
        (error) => {
          console.error("Error getting location:", error);
          alert("Make sure you've allowed location permissions in your browser!");
        }
      );
    } else {
      alert("Your browser does not support geolocation.");
    }
  };

  const routeData = useMemo(() => {
    const filtered = activeFilter === 'all' 
      ? ADVENTURES 
      : ADVENTURES.filter(adv => adv.type === activeFilter);

    return {
      type: 'FeatureCollection',
      features: filtered.map((adv) => ({
        type: 'Feature',
        geometry: {
          type: 'LineString',
          coordinates: [HUB_COORDINATES, adv.coordinates]
        }
      }))
    };
  }, [activeFilter]);

  const routeLayerStyle: LineLayerSpecification = {
    id: 'hub-routes',
    type: 'line',
    source: 'routes',
    layout: { 'line-join': 'round', 'line-cap': 'round' },
    paint: {
      'line-color': '#9CC6DB', 
      'line-width': 2,
      'line-dasharray': [2, 4], 
      'line-opacity': 0.6
    }
  };

  const filteredAdventures = activeFilter === 'all' 
    ? ADVENTURES 
    : ADVENTURES.filter(adv => adv.type === activeFilter);

  return (
    <div className="w-full h-full relative bg-app-black">
      <Map
        ref={mapRef}
        {...viewState}
        onMove={evt => setViewState(evt.viewState)}
        mapStyle="https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json"
        style={{ width: '100%', height: '100%' }}
        attributionControl={false}
        // NEW: This single line enables native MapLibre 3D terrain!
        terrain={is3D ? { source: '3d-terrain', exaggeration: 1.5 } : undefined}
      >
        {/* NEW: AWS Open Data Elevation Source */}
        <Source
          id="3d-terrain"
          type="raster-dem"
          tiles={['https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png']}
          encoding="terrarium"
          maxzoom={14}
          tileSize={256}
        />

        {/* @ts-expect-error */}
        <Source id="routes" type="geojson" data={routeData}>
          <Layer {...routeLayerStyle} />
        </Source>

        <Marker longitude={HUB_COORDINATES[0]} latitude={HUB_COORDINATES[1]} anchor="center">
          <div className="w-4 h-4 bg-white rounded-full border-4 border-app-black shadow-[0_0_20px_rgba(255,255,255,0.8)] z-50 animate-pulse" />
        </Marker>

        {userLocation && (
          <Marker longitude={userLocation[0]} latitude={userLocation[1]} anchor="center" zIndex={50}>
            <div className="relative flex items-center justify-center">
              <div className="absolute w-8 h-8 bg-green-500/40 rounded-full animate-ping" />
              <div className="relative z-10 w-4 h-4 bg-green-500 rounded-full border-2 border-app-black shadow-[0_0_15px_rgba(34,197,94,0.8)]" />
            </div>
          </Marker>
        )}

        {filteredAdventures.map((adv) => (
          <Marker 
            key={adv.id}
            longitude={adv.coordinates[0]} 
            latitude={adv.coordinates[1]}
            anchor="center"
            onClick={(e) => {
              e.originalEvent.stopPropagation();
              handleMarkerClick(adv);
            }}
          >
            <div className="relative group cursor-pointer flex items-center justify-center w-10 h-10">
              <div className="absolute inset-1 rounded-full bg-app-blue/40 animate-ping opacity-75 group-hover:hidden" />
              <div className="relative z-10 w-8 h-8 bg-app-blue rounded-full border-2 border-app-black shadow-[0_0_15px_rgba(156,198,219,0.5)] flex items-center justify-center transition-all duration-300 group-hover:scale-125 group-hover:bg-white">
                {adv.type === 'trek' ? <TrekIcon /> : <RideIcon />}
              </div>
              <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 hidden group-hover:block whitespace-nowrap bg-zinc-900 text-white text-xs px-2 py-1 rounded shadow-lg pointer-events-none z-50">
                {adv.title}
              </div>
            </div>
          </Marker>
        ))}
      </Map>

      {selectedAdventure && (
        <div className="absolute top-4 right-4 bottom-24 w-full max-w-md z-40 flex flex-col pointer-events-none">
          <div className="flex-1 bg-zinc-900/80 backdrop-blur-xl border border-zinc-700/50 rounded-2xl shadow-2xl overflow-hidden flex flex-col pointer-events-auto transition-all duration-500 animate-in slide-in-from-right-8 fade-in">
            <div className="relative h-64 bg-zinc-800">
              <button onClick={() => setSelectedAdventure(null)} className="absolute top-4 right-4 z-10 w-8 h-8 flex items-center justify-center rounded-full bg-black/50 hover:bg-black/80 text-white backdrop-blur-sm transition-colors">
                ✕
              </button>
              <div className="absolute top-4 left-4 z-10">
                <span className="text-[10px] font-bold uppercase tracking-widest text-black bg-[#9CC6DB] px-3 py-1.5 rounded-full shadow-lg">
                  {selectedAdventure.type}
                </span>
              </div>
              {selectedAdventure.images && selectedAdventure.images.length > 0 ? (
                <img src={selectedAdventure.images[0]} alt={selectedAdventure.title} className="w-full h-full object-cover"/>
              ) : (
                <div className="w-full h-full bg-zinc-800 flex items-center justify-center text-zinc-600">No visual intel available.</div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/90 via-zinc-900/40 to-transparent" />
              <div className="absolute bottom-0 left-0 w-full p-6">
                <h2 className="text-3xl font-extrabold text-white tracking-tight leading-tight">{selectedAdventure.title}</h2>
              </div>
            </div>
            <div className="p-6 flex-1 overflow-y-auto scrollbar-hide space-y-6">
              <p className="text-[#9CC6DB] font-medium text-sm border-l-2 border-[#9CC6DB] pl-3 italic">
                {selectedAdventure.summary}
              </p>
              <div className="space-y-4">
                {selectedAdventure.content.map((paragraph, index) => (
                  <p key={index} className="text-zinc-300 leading-relaxed text-[15px]">{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mission Control Bar */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2 bg-app-black/60 backdrop-blur-md p-2 rounded-full border border-zinc-800 shadow-2xl">
        <button onClick={() => setActiveFilter('all')} className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${activeFilter === 'all' ? 'bg-white text-app-black' : 'text-zinc-400 hover:text-white'}`}>
          All Intel
        </button>
        <button onClick={() => setActiveFilter('trek')} className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${activeFilter === 'trek' ? 'bg-app-blue text-app-black' : 'text-zinc-400 hover:text-white'}`}>
          Treks
        </button>
        <button onClick={() => setActiveFilter('ride')} className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${activeFilter === 'ride' ? 'bg-app-blue text-app-black' : 'text-zinc-400 hover:text-white'}`}>
          Rides
        </button>
        
        <div className="w-px h-6 bg-zinc-700 mx-1"></div>

        <button onClick={handleLocateMe} className="px-4 py-2 rounded-full text-sm font-medium transition-colors bg-zinc-800/80 text-green-400 hover:bg-zinc-700 hover:text-green-300 border border-green-500/30 flex items-center gap-2">
          <CrosshairIcon />
          Locate
        </button>

        {/* NEW: 3D Terrain Toggle Button */}
        <button 
          onClick={() => {
            setIs3D(!is3D);
            // Add a cinematic camera sweep when toggling
            mapRef.current?.flyTo({ 
              pitch: !is3D ? 75 : 45, 
              duration: 1500 
            });
          }} 
          className={`px-4 py-2 rounded-full text-sm font-medium transition-colors border flex items-center gap-2 ${is3D ? 'bg-indigo-500/20 text-indigo-300 border-indigo-500/50' : 'bg-zinc-800/80 text-zinc-400 hover:text-white border-transparent'}`}
        >
          <Mountain3DIcon />
          3D Terrain
        </button>
      </div>
    </div>
  );
}