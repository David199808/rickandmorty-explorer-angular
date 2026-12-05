export interface InfoApi {
  count: number;
  pages: number;
  next: string | null;
  prev: string | null;
}

export type LocationApi = {
  name: string;
  url: string;
};

export interface PersonajeApi {
  id: number;
  name: string;
  status: string;
  species: string;
  gender: string;
  image: string;
  location: LocationApi;
}

export type RespuestaApi = {
  info: InfoApi;
  results: PersonajeApi[];
};
