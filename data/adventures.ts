// src/data/adventures.ts

import { panhalaGPX } from "@/components/ui/data/routes/panhala-route";




export interface AdventureLocation {
  id: string;
  title: string;
  type: 'trek' | 'ride';
  coordinates: [number, number]; 
  summary: string;
  content: string[]; 
  images: string[]; // <-- Added images array
  gpxData?: string;
}

export const ADVENTURES: AdventureLocation[] = [
  {
    id: "panhala-fort",
    title: "Panhala Fort Sunrise Ride",
    type: "ride",
    coordinates: [74.1084, 16.8152],
    summary: "A crisp morning climb through the mist.",
    content: [
      "We started the climb just as the sky began to turn a deep indigo. The air was biting cold, typical for a pre-dawn ride up to the fort.",
      "The asphalt was still damp from the overnight dew. Around the third hairpin bend, the gradient really kicks in, forcing you to drop a gear and grind it out while the valley slowly lights up below you.",
      "Reaching the top and watching the sun break over the Sahyadri ranges made every burning muscle worth it."
    ],
    images: [
      "https://images.unsplash.com/photo-1558981806-ec527fa84c39?q=80&w=800&auto=format&fit=crop", // Motorcycle mountain road
      "https://images.unsplash.com/photo-1623861598285-802c67ea4b59?q=80&w=800&auto=format&fit=crop"  // Misty mountains
    ],
    gpxData: panhalaGPX
  },
  {
    id: "vishalgad-trek",
    title: "Vishalgad Monsoon Expedition",
    type: "trek",
    coordinates: [73.7844, 16.8786],
    summary: "Navigating the dense jungle trails during the peak of monsoon.",
    content: [
      "The trail to Vishalgad during peak monsoon is not for the faint of heart. The laterite soil turns into a slick red clay, and the canopy overhead blocks out almost all direct sunlight.",
      "Visibility dropped to less than ten meters due to the dense fog rolling in from the coast. Every step required absolute focus.",
      "We eventually broke through the tree line to find the ancient stone walls completely engulfed in moss and waterfalls."
    ],
    images: [
      "https://images.unsplash.com/photo-1542228519-247065963ec7?q=80&w=800&auto=format&fit=crop", // Dense forest
      "https://images.unsplash.com/photo-1601058268499-e52658b8bb88?q=80&w=800&auto=format&fit=crop"  // Waterfall/monsoon vibe
    ]
  },
  {
    id: "radhanagari-loop",
    title: "Radhanagari Dam Circuit",
    type: "ride",
    coordinates: [73.9880, 16.4020],
    summary: "Long endurance ride around the backwaters.",
    content: [
      "This was a true test of endurance. A 100+ kilometer loop wrapping around the massive catchment area.",
      "The road surface varies wildly from smooth tarmac to broken gravel, keeping you constantly on your toes. The absolute silence of the backwaters was the highlight of the day."
    ],
    images: [
      "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=800&auto=format&fit=crop", // Open road/lake
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=800&auto=format&fit=crop"  // Scenic water landscape
    ]
  }
];