import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// It's a known issue with react-leaflet that default icon paths are not set up correctly.
// The following lines manually set the paths for the marker icons.
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

const InteractiveMap = () => {
  const position: [number, number] = [-6.2088, 147.1894]; // Centered on PNG

  return (
    <MapContainer center={position} zoom={6} style={{ height: '100%', width: '100%' }}>
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      />
      <Marker position={[-9.4780, 147.1494]}>
        <Popup>
          Port Moresby Branch
        </Popup>
      </Marker>
    </MapContainer>
  );
};

export default InteractiveMap;
