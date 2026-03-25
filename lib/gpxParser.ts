// src/lib/gpxParser.ts
import { gpx } from '@tmcw/togeojson';
import { DOMParser } from '@xmldom/xmldom';

export function parseGPXtoGeoJSON(gpxString: string) {
  try {
    const parser = new DOMParser();
    const doc = parser.parseFromString(gpxString, 'text/xml');
    
    // Convert the parsed XML document into a GeoJSON FeatureCollection
    const geojson = gpx(doc);
    return geojson;
  } catch (error) {
    console.error("Failed to parse GPX data:", error);
    return null;
  }
}