// src/data/location.ts
export interface LocationInfo {
  address: string;
  neighborhood: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  formattedAddress: string;
  googleMapsUrl: string;
  googleMapsEmbedUrl: string;
}

export const locationInfo: LocationInfo = {
  address: 'Av. Egydio Gerônymo Munaretto, 4000',
  neighborhood: 'Jardim Panorama',
  city: 'Toledo',
  state: 'PR',
  postalCode: '85911-000',
  country: 'Brasil',
  formattedAddress:
    'Av. Egydio Gerônymo Munaretto, 4000 - Jardim Panorama, Toledo - PR, 85911-000, Brasil',
  googleMapsUrl:
    'https://maps.google.com/?q=Av.+Egydio+Ger%C3%B4nymo+Munaretto,+4000+-+Jardim+Panorama,+Toledo+-+PR,+85911-000',
  googleMapsEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3618.328731393699!2d-53.7656911!3d-24.7171926!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94f3957eb653c899%3A0x63351a0210fa0958!2sAv.%20Egydio%20Ger%C3%B4nymo%20Munaretto%2C%204000%20-%20Jardim%20Panorama%2C%20Toledo%20-%20PR%2C%2085911-000!5e0!3m2!1spt-BR!2sbr!4v1700000000000!5m2!1spt-BR!2sbr'
};
