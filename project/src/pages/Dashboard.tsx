import { useMemo } from 'react';
import { Film, Tv, Globe, Layers, Calendar, Search, X, Filter } from 'lucide-react';
import { Layout } from '../components/layout';
import { KPICard, FileUpload, Loading, EmptyState } from '../components/ui';
import {
  TypePieChart,
  YearLineChart,
  CountryBarChart,
  RatingBarChart,
  GenreBarChart,
  MonthlyAreaChart,
  DurationHistogram,
} from '../components/charts';
import { useData } from '../hooks/useData';
import {
  getTypeDistribution,
  getReleasesByYear,
  getTopCountries,
  getRatingsDistribution,
  getTopGenres,
  getMonthlyAdditions,
  getDurationDistribution,
} from '../utils/dataProcessing';
import type { Filters } from '../types/netflix';

function Dashboard() {
  const {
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
  } = useData();

  const chartData = useMemo(() => ({
    typeDistribution: getTypeDistribution(filteredData),
    releasesByYear: getReleasesByYear(filteredData),
    topCountries: getTopCountries(filteredData),
    ratingsDistribution: getRatingsDistribution(filteredData),
    topGenres: getTopGenres(filteredData),
    monthlyAdditions: getMonthlyAdditions(filteredData),
    durationDistribution: getDurationDistribution(filteredData),
  }), [filteredData]);

  const handleFilterChange = (key: keyof Filters, value: string) => {
    setFilters({ ...filters, [key]: value });
  };

  const hasActiveFilters = Object.values(filters).some(v => v);

  if (loading) {
    return (
      <Layout>
        <div className="max-w-7xl mx-auto px-4 py-8">
          <Loading message="Processing dataset..." />
        </div>
      </Layout>
    );
  }

  if (error) {
    return (
      <Layout>
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="bg-red-900/20 border border-red-500 rounded-lg p-6 text-center">
            <p className="text-red-400">{error}</p>
            <button onClick={resetFilters} className="btn-primary mt-4">
              Try Again
            </button>
          </div>
        </div>
      </Layout>
    );
  }

  if (!isDataLoaded) {
    return (
      <Layout>
        <div className="max-w-3xl mx-auto px-4 py-12">
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Upload Your Dataset
            </h1>
            <p className="text-netflix-text-secondary">
              Upload the netflix_titles.csv file to begin your analysis
            </p>
          </div>
          <FileUpload onFileSelect={loadData} loading={loading} />
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
            Dashboard
          </h1>
          <p className="text-netflix-text-secondary">
            Interactive analysis of Netflix content
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-netflix-text-secondary w-5 h-5" />
          <input
            type="text"
            placeholder="Search by title..."
            value={filters.search}
            onChange={(e) => handleFilterChange('search', e.target.value)}
            className="search-input"
          />
          {filters.search && (
            <button
              onClick={() => handleFilterChange('search', '')}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-netflix-text-secondary hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Filters */}
        <div className="bg-netflix-dark-gray border border-netflix-light-gray rounded-lg p-4 mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <Filter className="w-5 h-5 text-netflix-red" />
              <span className="text-white font-semibold">Filters</span>
              {hasActiveFilters && (
                <span className="bg-netflix-red text-white text-xs px-2 py-1 rounded-full">
                  Active
                </span>
              )}
            </div>
            {hasActiveFilters && (
              <button
                onClick={resetFilters}
                className="text-netflix-text-secondary hover:text-netflix-red transition-colors text-sm"
              >
                Clear All
              </button>
            )}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            <div>
              <label className="text-netflix-text-secondary text-sm mb-1 block">Type</label>
              <select
                value={filters.type}
                onChange={(e) => handleFilterChange('type', e.target.value)}
                className="filter-select w-full"
              >
                <option value="">All Types</option>
                <option value="Movie">Movies</option>
                <option value="TV Show">TV Shows</option>
              </select>
            </div>

            <div>
              <label className="text-netflix-text-secondary text-sm mb-1 block">Year</label>
              <select
                value={filters.releaseYear}
                onChange={(e) => handleFilterChange('releaseYear', e.target.value)}
                className="filter-select w-full"
              >
                <option value="">All Years</option>
                {years.slice(-20).reverse().map((year) => (
                  <option key={year} value={year}>{year}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-netflix-text-secondary text-sm mb-1 block">Country</label>
              <select
                value={filters.country}
                onChange={(e) => handleFilterChange('country', e.target.value)}
                className="filter-select w-full"
              >
                <option value="">All Countries</option>
                {countries.slice(0, 20).map((country) => (
                  <option key={country} value={country}>{country}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-netflix-text-secondary text-sm mb-1 block">Genre</label>
              <select
                value={filters.genre}
                onChange={(e) => handleFilterChange('genre', e.target.value)}
                className="filter-select w-full"
              >
                <option value="">All Genres</option>
                {genres.slice(0, 20).map((genre) => (
                  <option key={genre} value={genre}>{genre}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-netflix-text-secondary text-sm mb-1 block">Rating</label>
              <select
                value={filters.rating}
                onChange={(e) => handleFilterChange('rating', e.target.value)}
                className="filter-select w-full"
              >
                <option value="">All Ratings</option>
                {ratings.map((rating) => (
                  <option key={rating} value={rating}>{rating}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-4 text-netflix-text-secondary text-sm">
            Showing {filteredData.length.toLocaleString()} titles
            {hasActiveFilters && ` (filtered)`}
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          <KPICard
            title="Total Titles"
            value={kpis.totalTitles}
            icon={<Film className="w-7 h-7" />}
            color="#E50914"
          />
          <KPICard
            title="Movies"
            value={kpis.totalMovies}
            icon={<Film className="w-7 h-7" />}
            color="#5642C1"
          />
          <KPICard
            title="TV Shows"
            value={kpis.totalTVShows}
            icon={<Tv className="w-7 h-7" />}
            color="#10B981"
          />
          <KPICard
            title="Countries"
            value={kpis.totalCountries}
            icon={<Globe className="w-7 h-7" />}
            color="#F59E0B"
          />
          <KPICard
            title="Genres"
            value={kpis.totalGenres}
            icon={<Layers className="w-7 h-7" />}
            color="#EC4899"
          />
          <KPICard
            title="Latest Year"
            value={kpis.latestYear}
            icon={<Calendar className="w-7 h-7" />}
            color="#3B82F6"
          />
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Movies vs TV Shows */}
          <div className="chart-container">
            <h3 className="text-lg font-semibold text-white mb-4">
              Content Distribution: Movies vs TV Shows
            </h3>
            <TypePieChart data={chartData.typeDistribution} />
          </div>

          {/* Top Genres */}
          <div className="chart-container">
            <h3 className="text-lg font-semibold text-white mb-4">
              Top 10 Genres
            </h3>
            <GenreBarChart data={chartData.topGenres} />
          </div>

          {/* Titles by Year */}
          <div className="chart-container lg:col-span-2">
            <h3 className="text-lg font-semibold text-white mb-4">
              Titles Released by Year
            </h3>
            <YearLineChart data={chartData.releasesByYear} />
          </div>

          {/* Top Countries */}
          <div className="chart-container">
            <h3 className="text-lg font-semibold text-white mb-4">
              Top 10 Content Producing Countries
            </h3>
            <CountryBarChart data={chartData.topCountries} />
          </div>

          {/* Ratings Distribution */}
          <div className="chart-container">
            <h3 className="text-lg font-semibold text-white mb-4">
              Ratings Distribution
            </h3>
            <RatingBarChart data={chartData.ratingsDistribution} />
          </div>

          {/* Monthly Additions */}
          <div className="chart-container lg:col-span-2">
            <h3 className="text-lg font-semibold text-white mb-4">
              Monthly Additions to Netflix
            </h3>
            <MonthlyAreaChart data={chartData.monthlyAdditions} />
          </div>

          {/* Duration Histogram */}
          <div className="chart-container lg:col-span-2">
            <h3 className="text-lg font-semibold text-white mb-4">
              Movie Duration Distribution
            </h3>
            <DurationHistogram data={chartData.durationDistribution} />
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default Dashboard;
