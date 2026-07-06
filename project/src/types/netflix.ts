export interface NetflixTitle {
  show_id: string;
  type: 'Movie' | 'TV Show';
  title: string;
  director: string;
  cast: string;
  country: string;
  date_added: string;
  release_year: number;
  rating: string;
  duration: string;
  listed_in: string;
  description: string;
}

export interface Filters {
  type: string;
  releaseYear: string;
  country: string;
  genre: string;
  rating: string;
  search: string;
}

export interface KPIData {
  totalTitles: number;
  totalMovies: number;
  totalTVShows: number;
  totalCountries: number;
  totalGenres: number;
  latestYear: number;
}

export interface ChartData {
  name: string;
  value: number;
  fill?: string;
}
