"use client";

import { useState, useRef, useMemo } from 'react';
import Map, { Marker, MapRef, Source, Layer, LineLayerSpecification } from 'react-map-gl/maplibre';
import 'maplibre-gl/dist/maplibre-gl.css';

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { AdventureLocation, ADVENTURES } from '../../data/adventures';

// 1. Define your new Hub/Center Point [longitude, latitude]
// Note: Map systems always use Longitude first!
const HUB_COORDINATES = [73.9130967700188, 18.567844687590593]; 

export default function MapViewer() {
  const mapRef = useRef<MapRef>(null);
  const [selectedAdventure, setSelectedAdventure] = useState<AdventureLocation | null>(null);

  // 2. Set the initial view to your new center point
  const [viewState, setViewState] = useState({
    longitude: HUB_COORDINATES[0], 
    latitude: HUB_COORDINATES[1], 
    zoom: 7.5, // Zoomed out slightly so you can see the routes extending outward
    pitch: 45, 
    bearing: 0
  });

  const handleMarkerClick = (adv: AdventureLocation) => {
    mapRef.current?.flyTo({
      center: [adv.coordinates[0], adv.coordinates[1]],
      zoom: 12,
      pitch: 60, 
      duration: 2000, 
    });
    setSelectedAdventure(adv);
  };

  // 3. Generate the GeoJSON Route Data dynamically
  // useMemo ensures we don't recalculate this geometry on every single frame render
  const routeData = useMemo(() => {
    return {
      type: 'FeatureCollection',
      features: ADVENTURES.map((adv) => ({
        type: 'Feature',
        geometry: {
          type: 'LineString',
          coordinates: [
            HUB_COORDINATES, // Start at the center point
            adv.coordinates  // End at the adventure marker
          ]
        }
      }))
    };
  }, []);

  // 4. Define the visual style of the lines
  const routeLayerStyle: LineLayerSpecification = {
    id: 'hub-routes',
    type: 'line',
    source: 'routes',
    layout: {
      'line-join': 'round',
      'line-cap': 'round'
    },
    paint: {
      'line-color': '#9CC6DB', // Your signature powder blue
      'line-width': 2,
      'line-dasharray': [2, 4], // Makes the line dashed (2px dash, 4px gap) for a "radar" look
      'line-opacity': 0.6
    }
  };

  return (
    <div className="w-full h-full relative bg-app-black">
      <Map
        ref={mapRef}
        {...viewState}
        onMove={evt => setViewState(evt.viewState)}
        mapStyle="https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json"
        style={{ width: '100%', height: '100%' }}
        attributionControl={false}
      >
        {/* Render the Route Lines under the markers */}
        {/* @ts-expect-error - GeoJSON types can be finicky in strict mode */}
        <Source id="routes" type="geojson" data={routeData}>
          <Layer {...routeLayerStyle} />
        </Source>

        {/* Render the Center Hub Marker (Distinct from the others) */}
        <Marker 
          longitude={HUB_COORDINATES[0]} 
          latitude={HUB_COORDINATES[1]}
          anchor="center"
        >
          <div className="w-4 h-4 bg-white rounded-full border-4 border-app-black shadow-[0_0_20px_rgba(255,255,255,0.8)] z-50 animate-pulse" />
        </Marker>

        {/* Render the Adventure Markers */}
        {ADVENTURES.map((adv) => (
          <Marker 
            key={adv.id}
            longitude={adv.coordinates[0]} 
            latitude={adv.coordinates[1]}
            anchor="bottom"
            onClick={(e) => {
              e.originalEvent.stopPropagation();
              handleMarkerClick(adv);
            }}
          >
            <div className="relative group cursor-pointer">
              <div className="w-5 h-5 bg-app-blue rounded-full border-2 border-app-black shadow-[0_0_15px_rgba(156,198,219,0.5)] transition-transform duration-300 group-hover:scale-125 group-hover:bg-white" />
              <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 hidden group-hover:block whitespace-nowrap bg-zinc-900 text-white text-xs px-2 py-1 rounded shadow-lg pointer-events-none">
                {adv.title}
              </div>
            </div>
          </Marker>
        ))}
      </Map>

      {/* The Slide-Out Blog Container */}
      <Sheet 
        open={selectedAdventure !== null} 
        onOpenChange={(open) => !open && setSelectedAdventure(null)}
      >
        <SheetContent side="right" className="w-full sm:max-w-md bg-app-black border-l border-zinc-800 text-white p-0 flex flex-col shadow-2xl">
          <div className="h-56 w-full bg-zinc-900 relative border-b border-zinc-800 flex items-end p-6">
             <span className="text-xs font-bold uppercase tracking-wider text-app-black bg-app-blue px-2 py-1 rounded-sm shadow-sm">
               {selectedAdventure?.type}
             </span>
          </div>

          <div className="p-6 flex-1 overflow-y-auto scrollbar-hide">
            <SheetHeader className="text-left mb-6">
              <SheetTitle className="text-3xl font-bold text-white tracking-tight">
                {selectedAdventure?.title}
              </SheetTitle>
              <SheetDescription className="text-zinc-400 mt-2 text-base">
                {selectedAdventure?.summary}
              </SheetDescription>
            </SheetHeader>

            <div className="pb-10 space-y-5">
              {selectedAdventure?.content.map((paragraph, index) => (
                <p key={index} className="text-zinc-300 leading-relaxed text-base">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}