import Papa from 'papaparse';
import type { NetflixTitle, Filters, KPIData, ChartData } from '../types/netflix';

/* Parse CSV file and return structured data */
export function parseCSV(file: File): Promise<NetflixTitle[]> {
  return new Promise((resolve, reject) => {
    Papa.parse<NetflixTitle>(file, {
      header: true,
      skipEmptyLines: true,
      transformHeader: (header) => header.trim(),
      transform: (value) => value.trim(),
      complete: (results) => {
        const data = results.data.map((row, index) => ({
          ...row,
          show_id: row.show_id || `N${index + 1}`,
          release_year: parseInt(row.release_year as unknown as string) || 0,
          type: (row.type === 'TV Show' ? 'TV Show' : 'Movie') as 'Movie' | 'TV Show',
        }));
        resolve(data);
      },
      error: (error) => {
        reject(error);
      },
    });
  });
}

/* Apply filters to the dataset */
export function applyFilters(data: NetflixTitle[], filters: Filters): NetflixTitle[] {
  return data.filter((item) => {
    if (filters.type && item.type !== filters.type) return false;
    if (filters.releaseYear && item.release_year.toString() !== filters.releaseYear) return false;
    if (filters.country && !item.country.toLowerCase().includes(filters.country.toLowerCase())) return false;
    if (filters.genre && !item.listed_in.toLowerCase().includes(filters.genre.toLowerCase())) return false;
    if (filters.rating && item.rating !== filters.rating) return false;
    if (filters.search && !item.title.toLowerCase().includes(filters.search.toLowerCase())) return false;
    return true;
  });
}

/* Calculate KPI metrics from data */
export function calculateKPIs(data: NetflixTitle[]): KPIData {
  const movies = data.filter(item => item.type === 'Movie');
  const tvShows = data.filter(item => item.type === 'TV Show');

  const countries = new Set<string>();
  const genres = new Set<string>();

  data.forEach(item => {
    if (item.country) {
      item.country.split(',').forEach(c => countries.add(c.trim()));
    }
    if (item.listed_in) {
      item.listed_in.split(',').forEach(g => genres.add(g.trim()));
    }
  });

  const latestYear = Math.max(...data.map(item => item.release_year));

  return {
    totalTitles: data.length,
    totalMovies: movies.length,
    totalTVShows: tvShows.length,
    totalCountries: countries.size,
    totalGenres: genres.size,
    latestYear: latestYear || 0,
  };
}

/* Get Movies vs TV Shows distribution for pie chart */
export function getTypeDistribution(data: NetflixTitle[]): ChartData[] {
  const movies = data.filter(item => item.type === 'Movie').length;
  const tvShows = data.filter(item => item.type === 'TV Show').length;

  return [
    { name: 'Movies', value: movies, fill: '#E50914' },
    { name: 'TV Shows', value: tvShows, fill: '#5642C1' },
  ];
}

/* Get titles released by year for line chart */
export function getReleasesByYear(data: NetflixTitle[]): ChartData[] {
  const yearCount: Record<number, number> = {};

  data.forEach(item => {
    const year = item.release_year;
    if (year) {
      yearCount[year] = (yearCount[year] || 0) + 1;
    }
  });

  return Object.entries(yearCount)
    .map(([year, count]) => ({ name: year, value: count }))
    .sort((a, b) => parseInt(a.name) - parseInt(b.name));
}

/* Get top countries for bar chart */
export function getTopCountries(data: NetflixTitle[], limit = 10): ChartData[] {
  const countryCount: Record<string, number> = {};

  data.forEach(item => {
    if (item.country) {
      item.country.split(',').forEach(country => {
        const trimmed = country.trim();
        if (trimmed) {
          countryCount[trimmed] = (countryCount[trimmed] || 0) + 1;
        }
      });
    }
  });

  return Object.entries(countryCount)
    .map(([country, count]) => ({ name: country, value: count }))
    .sort((a, b) => b.value - a.value)
    .slice(0, limit);
}

/* Get ratings distribution for bar chart */
export function getRatingsDistribution(data: NetflixTitle[]): ChartData[] {
  const ratingCount: Record<string, number> = {};

  data.forEach(item => {
    if (item.rating) {
      ratingCount[item.rating] = (ratingCount[item.rating] || 0) + 1;
    }
  });

  return Object.entries(ratingCount)
    .map(([rating, count]) => ({ name: rating, value: count }))
    .sort((a, b) => b.value - a.value);
}

/* Get top genres for horizontal bar chart */
export function getTopGenres(data: NetflixTitle[], limit = 10): ChartData[] {
  const genreCount: Record<string, number> = {};

  data.forEach(item => {
    if (item.listed_in) {
      item.listed_in.split(',').forEach(genre => {
        const trimmed = genre.trim();
        if (trimmed) {
          genreCount[trimmed] = (genreCount[trimmed] || 0) + 1;
        }
      });
    }
  });

  return Object.entries(genreCount)
    .map(([genre, count]) => ({ name: genre, value: count }))
    .sort((a, b) => b.value - a.value)
    .slice(0, limit);
}

/* Get monthly additions for area chart */
export function getMonthlyAdditions(data: NetflixTitle[]): ChartData[] {
  const monthCount: Record<string, number> = {};

  data.forEach(item => {
    if (item.date_added) {
      const dateStr = item.date_added.trim();
      const parts = dateStr.split(' ');
      if (parts.length >= 2) {
        const monthYear = `${parts[0]} ${parts[parts.length - 1]}`;
        monthCount[monthYear] = (monthCount[monthYear] || 0) + 1;
      }
    }
  });

  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'];

  return Object.entries(monthCount)
    .map(([month, count]) => {
      const [monthName, year] = month.split(' ');
      return {
        name: month,
        value: count,
        sortKey: parseInt(year) * 100 + monthNames.indexOf(monthName)
      };
    })
    .sort((a, b) => a.sortKey - b.sortKey)
    .slice(-24)
    .map(({ sortKey, ...rest }) => rest);
}

/* Get movie duration distribution for histogram */
export function getDurationDistribution(data: NetflixTitle[]): ChartData[] {
  const durations: number[] = [];

  data.forEach(item => {
    if (item.type === 'Movie' && item.duration) {
      const match = item.duration.match(/(\d+)\s*min/);
      if (match) {
        durations.push(parseInt(match[1]));
      }
    }
  });

  const buckets: Record<string, number> = {
    '0-30': 0, '31-60': 0, '61-90': 0, '91-120': 0, '121-150': 0, '150+': 0
  };

  durations.forEach(duration => {
    if (duration <= 30) buckets['0-30']++;
    else if (duration <= 60) buckets['31-60']++;
    else if (duration <= 90) buckets['61-90']++;
    else if (duration <= 120) buckets['91-120']++;
    else if (duration <= 150) buckets['121-150']++;
    else buckets['150+']++;
  });

  return Object.entries(buckets).map(([range, count]) => ({ name: range, value: count }));
}

/* Get unique values for filter dropdowns */
export function getUniqueValues(data: NetflixTitle[], field: keyof NetflixTitle): string[] {
  const values = new Set<string>();

  data.forEach(item => {
    const value = item[field];
    if (value) {
      if (field === 'country' || field === 'listed_in') {
        (value as string).split(',').forEach(v => values.add(v.trim()));
      } else {
        values.add(value as string);
      }
    }
  });

  return Array.from(values).filter(v => v).sort();
}

/* Get unique years for year filter */
export function getUniqueYears(data: NetflixTitle[]): number[] {
  const years = new Set<number>();
  data.forEach(item => {
    if (item.release_year) {
      years.add(item.release_year);
    }
  });
  return Array.from(years).sort((a, b) => a - b);
}

/* Export filtered data to CSV format */
function exportToCSV(data: NetflixTitle[]): string {
  const headers = [
    'show_id', 'type', 'title', 'director', 'cast', 'country',
    'date_added', 'release_year', 'rating', 'duration', 'listed_in', 'description'
  ];

  const rows = data.map(item =>
    headers.map(h => {
      const value = item[h as keyof NetflixTitle];
      return typeof value === 'string' && (value.includes(',') || value.includes('"'))
        ? `"${value.replace(/"/g, '""')}"`
        : String(value);
    }).join(',')
  );

  return [headers.join(','), ...rows].join('\n');
}

/* Download CSV file */
export function downloadCSV(data: NetflixTitle[], filename: string): void {
  const csv = exportToCSV(data);
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
  URL.revokeObjectURL(link.href);
}
