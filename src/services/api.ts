const API_URL = 'https://valencia.opendatasoft.com/api/v2/catalog/datasets/carregadors-vehicles-electrics-cargadores-vehiculos-electricos/records';

export const fetchCargadores = async () => {
  const response = await fetch(API_URL);
  return await response.json();
};