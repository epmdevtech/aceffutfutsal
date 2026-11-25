export type LocationPoint = {
  id: string;
  label: string;
  title: string;
  marker: string;
  street: string;
  locality: string;
  fullAddress: string;
  coordinates: readonly [latitude: number, longitude: number];
  placeId: string;
};

export const locationPoints: readonly LocationPoint[] = [
  {
    id: 'panorama',
    label: 'Polo 1 · Endereço principal',
    title: 'Jardim Panorama',
    marker: 'Polo 1 · Jardim Panorama',
    street: 'Av. Egydio Gerônymo Munaretto, 4000',
    locality: 'Jardim Panorama, Toledo (PR) · CEP 85911-000',
    fullAddress:
      'Av. Egydio Gerônymo Munaretto, 4000 - Jardim Panorama, Toledo - PR, 85911-000, Brasil',
    coordinates: [-24.7548668, -53.7353916],
    placeId: 'ChIJr1-3L4GV85QR3ZTBwqCWQVU'
  },
  {
    id: 'incomar',
    label: 'Polo 2 · Parceria',
    title: 'Colégio Vicentino Incomar',
    marker: 'Polo 2 · Centro',
    street: 'R. Rui Barbosa, 1324',
    locality: 'Centro, Toledo (PR) · CEP 85900-040',
    fullAddress:
      'R. Rui Barbosa, 1324 - Centro, Toledo - PR, 85900-040, Brasil',
    coordinates: [-24.7322573, -53.7369577],
    placeId: 'ChIJVVUFnoCV85QRyTsL0-02DHQ'
  }
];

export function directionsUrl(point: LocationPoint) {
  const params = new URLSearchParams({
    api: '1',
    destination: point.fullAddress,
    destination_place_id: point.placeId
  });
  return `https://www.google.com/maps/dir/?${params}`;
}
