// Build-time map rendering: turns world-atlas TopoJSON into static SVG paths.
// Nothing here ships to the browser; the page gets plain SVG.
// @ts-nocheck — d3-geo / topojson-client ship without bundled types.
import { feature, merge } from 'topojson-client';
import { geoNaturalEarth1, geoMercator, geoPath } from 'd3-geo';
import world110 from 'world-atlas/countries-110m.json';
import land50 from 'world-atlas/land-50m.json';
import type { Place } from '../data/travel';

export interface MapView {
  width: number;
  height: number;
  countries: { name: string; d: string; visited: boolean }[];
  pins: (Place & { x: number; y: number })[];
}

const countriesOf = (topo) => feature(topo, topo.objects.countries).features;

function render(features, projection, width, height, places: Place[], visitedSet: Set<string>): MapView {
  const path = geoPath(projection).digits(1);
  const countries = features
    .map((f) => ({ name: f.properties.name, d: path(f) ?? '', visited: visitedSet.has(f.properties.name) }))
    .filter((c) => c.d);
  const pins = places
    .map((p) => {
      const xy = projection([p.lon, p.lat]);
      return xy ? { ...p, x: +xy[0].toFixed(1), y: +xy[1].toFixed(1) } : null;
    })
    .filter((p) => p && p.x >= 0 && p.x <= width && p.y >= 0 && p.y <= height);
  return { width, height, countries, pins };
}

export function worldMap(places: Place[]): MapView {
  const width = 960, height = 500;
  const all = countriesOf(world110).filter((f) => f.properties.name !== 'Antarctica');
  const projection = geoNaturalEarth1().fitExtent([[8, 8], [width - 8, height - 8]], { type: 'FeatureCollection', features: all });
  // All land as ONE path with NO country borders (avoids depicting disputed boundaries,
  // which Natural Earth draws differently from India's official map). Pins mark places.
  const topo = world110;
  const landGeom = merge(topo, topo.objects.countries.geometries.filter((g) => g.properties.name !== 'Antarctica'));
  const path = geoPath(projection).digits(0);
  const land = { name: 'World', d: path(landGeom) ?? '', visited: false };
  const pins = render([], projection, width, height, places, new Set()).pins;
  return { width, height, countries: [land], pins };
}

export function indiaMap(places: Place[]): MapView {
  const width = 600, height = 680;
  // Frame on the Indian subcontinent, but draw land/coastline only — no borders (see worldMap note).
  const projection = geoMercator()
    .fitExtent([[24, 24], [width - 24, height - 24]], { type: 'MultiPoint', coordinates: [[68, 6.5], [97.5, 36]] })
    .clipExtent([[0, 0], [width, height]]); // drop everything outside the frame
  const land = feature(land50, land50.objects.land);
  const d = geoPath(projection).digits(1)(land) ?? '';
  const pins = render([], projection, width, height, places.filter((p) => p.country === 'India'), new Set()).pins;
  return { width, height, countries: [{ name: 'Land', d, visited: false }], pins };
}
