import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import type { NetflixTitle, Filters, KPIData } from '../types/netflix';
import { parseCSV, applyFilters, calculateKPIs, getUniqueValues, getUniqueYears } from '../utils/dataProcessing';

interface DataContextType {
  data: NetflixTitle[];
  filteredData: NetflixTitle[];
  filters: Filters;
  kpis: KPIData;
  countries: string[];
  genres: string[];
  ratings: string[];
  years: number[];
  loading: boolean;
  error: string | null;
  isDataLoaded: boolean;
  loadData: (file: File) => Promise<void>;
  setFilters: (filters: Filters) => void;
  resetFilters: () => void;
}

const defaultFilters: Filters = {
  type: '',
  releaseYear: '',
  country: '',
  genre: '',
  rating: '',
  search: '',
};

const defaultKPIs: KPIData = {
  totalTitles: 0,
  totalMovies: 0,
  totalTVShows: 0,
  totalCountries: 0,
  totalGenres: 0,
  latestYear: 0,
};

const DataContext = createContext<DataContextType | undefined>(undefined);

export function DataProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<NetflixTitle[]>([]);
  const [filteredData, setFilteredData] = useState<NetflixTitle[]>([]);
  const [filters, setFiltersState] = useState<Filters>(defaultFilters);
  const [kpis, setKPIs] = useState<KPIData>(defaultKPIs);
  const [countries, setCountries] = useState<string[]>([]);
  const [genres, setGenres] = useState<string[]>([]);
  const [ratings, setRatings] = useState<string[]>([]);
  const [years, setYears] = useState<number[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isDataLoaded, setIsDataLoaded] = useState(false);

  const loadData = useCallback(async (file: File) => {
    setLoading(true);
    setError(null);
    try {
      const parsedData = await parseCSV(file);
      setData(parsedData);
      setFilteredData(parsedData);
      setKPIs(calculateKPIs(parsedData));
      setCountries(getUniqueValues(parsedData, 'country'));
      setGenres(getUniqueValues(parsedData, 'listed_in'));
      setRatings(getUniqueValues(parsedData, 'rating'));
      setYears(getUniqueYears(parsedData));
      setIsDataLoaded(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to parse CSV file');
    } finally {
      setLoading(false);
    }
  }, []);

  const setFilters = useCallback(
    (newFilters: Filters) => {
      setFiltersState(newFilters);
      const filtered = applyFilters(data, newFilters);
      setFilteredData(filtered);
    },
    [data]
  );

  const resetFilters = useCallback(() => {
    setFiltersState(defaultFilters);
    setFilteredData(data);
  }, [data]);

  return (
    <DataContext.Provider
      value={{
        data,
        filteredData,
        filters,
        kpis,
        countries,
        genres,
        ratings,
        years,
        loading,
        error,
        isDataLoaded,
        loadData,
        setFilters,
        resetFilters,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}
