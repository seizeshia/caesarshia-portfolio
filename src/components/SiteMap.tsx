import { CircleMarker, MapContainer, TileLayer } from 'react-leaflet'
import { map } from '../data'
import 'leaflet/dist/leaflet.css'

const center: [number, number] = [map.lat, map.lng]

export function SiteMap() {
  return (
    <div className="map" aria-label="Map of Hell's Kitchen, New York">
      <MapContainer
        center={center}
        zoom={map.zoom}
        scrollWheelZoom={false}
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          attribution='&copy; OpenStreetMap &copy; CARTO'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />
        <CircleMarker
          center={center}
          radius={8}
          pathOptions={{
            color: '#fff',
            fillColor: '#fff',
            fillOpacity: 1,
            weight: 1,
          }}
        />
      </MapContainer>
    </div>
  )
}
