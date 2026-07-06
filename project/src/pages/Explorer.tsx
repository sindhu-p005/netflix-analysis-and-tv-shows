import { useState, useMemo } from 'react';
import { ChevronUp, ChevronDown, ChevronLeft, ChevronRight, Download, Search } from 'lucide-react';
import { Layout } from '../components/layout';
import { EmptyState, Button } from '../components/ui';
import { useData } from '../hooks/useData';
import { downloadCSV } from '../utils/dataProcessing';
import type { NetflixTitle } from '../types/netflix';

const ITEMS_PER_PAGE_OPTIONS = [10, 25, 50, 100];

type SortField = keyof NetflixTitle;
type SortDirection = 'asc' | 'desc';

export default function Explorer() {
  const { filteredData, loading, isDataLoaded } = useData();

  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(25);
  const [sortField, setSortField] = useState<SortField>('title');
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');
  const [localSearch, setLocalSearch] = useState('');

  const sortedData = useMemo(() => {
    let data = [...filteredData];

    if (localSearch) {
      data = data.filter(item =>
        item.title.toLowerCase().includes(localSearch.toLowerCase()) ||
        item.director.toLowerCase().includes(localSearch.toLowerCase()) ||
        item.cast.toLowerCase().includes(localSearch.toLowerCase())
      );
    }

    data.sort((a, b) => {
      const aVal = a[sortField];
      const bVal = b[sortField];

      if (typeof aVal === 'string' && typeof bVal === 'string') {
        return sortDirection === 'asc'
          ? aVal.localeCompare(bVal)
          : bVal.localeCompare(aVal);
      }

      if (typeof aVal === 'number' && typeof bVal === 'number') {
        return sortDirection === 'asc' ? aVal - bVal : bVal - aVal;
      }

      return 0;
    });

    return data;
  }, [filteredData, sortField, sortDirection, localSearch]);

  const totalPages = Math.ceil(sortedData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedData = sortedData.slice(startIndex, startIndex + itemsPerPage);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const handleExport = () => {
    downloadCSV(sortedData, 'netflix_filtered_data.csv');
  };

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return null;
    return sortDirection === 'asc'
      ? <ChevronUp className="w-4 h-4 inline ml-1" />
      : <ChevronDown className="w-4 h-4 inline ml-1" />;
  };

  if (!isDataLoaded) {
    return (
      <Layout>
        <div className="max-w-7xl mx-auto px-4 py-12">
          <EmptyState
            title="No Data Loaded"
            description="Please upload the dataset on the Dashboard page first to explore the data."
            showUpload
          />
        </div>
      </Layout>
    );
  }

  if (loading) {
    return (
      <Layout>
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="animate-pulse space-y-8">
            <div className="h-12 bg-netflix-dark-gray w-1/3 rounded"></div>
            <div className="h-96 bg-netflix-dark-gray rounded-xl"></div>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
              Dataset Explorer
            </h1>
            <p className="text-netflix-text-secondary">
              Browse and search through {sortedData.length.toLocaleString()} records
            </p>
          </div>
          <Button onClick={handleExport} icon={<Download className="w-4 h-4" />} className="mt-4 md:mt-0">
            Export CSV
          </Button>
        </div>

        {/* Search */}
        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-netflix-text-secondary w-5 h-5" />
          <input
            type="text"
            placeholder="Search by title, director, or cast..."
            value={localSearch}
            onChange={(e) => {
              setLocalSearch(e.target.value);
              setCurrentPage(1);
            }}
            className="search-input"
          />
        </div>

        {/* Table */}
        <div className="bg-netflix-dark-gray border border-netflix-light-gray rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1000px]">
              <thead>
                <tr>
                  {[
                    { key: 'title', label: 'Title' },
                    { key: 'type', label: 'Type' },
                    { key: 'release_year', label: 'Year' },
                    { key: 'rating', label: 'Rating' },
                    { key: 'duration', label: 'Duration' },
                    { key: 'country', label: 'Country' },
                    { key: 'listed_in', label: 'Genres' },
                  ].map(({ key, label }) => (
                    <th
                      key={key}
                      className="table-header cursor-pointer hover:bg-netflix-light-gray transition-colors"
                      onClick={() => handleSort(key as SortField)}
                    >
                      <span className="flex items-center">
                        {label}
                        <SortIcon field={key as SortField} />
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {paginatedData.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="text-center py-12 text-netflix-text-secondary">
                      No records found matching your search
                    </td>
                  </tr>
                ) : (
                  paginatedData.map((item, index) => (
                    <tr key={item.show_id || index} className="hover:bg-netflix-light-gray/50 transition-colors">
                      <td className="px-4 py-3 border-b border-netflix-light-gray font-medium text-white max-w-[200px] truncate">
                        {item.title || 'N/A'}
                      </td>
                      <td className="px-4 py-3 border-b border-netflix-light-gray">
                        <span className={`px-2 py-1 rounded text-xs ${
                          item.type === 'Movie'
                            ? 'bg-netflix-red/20 text-netflix-red'
                            : 'bg-purple-900/50 text-purple-400'
                        }`}>
                          {item.type}
                        </span>
                      </td>
                      <td className="px-4 py-3 border-b border-netflix-light-gray text-netflix-text-secondary">{item.release_year || 'N/A'}</td>
                      <td className="px-4 py-3 border-b border-netflix-light-gray text-netflix-text-secondary">{item.rating || 'N/A'}</td>
                      <td className="px-4 py-3 border-b border-netflix-light-gray text-netflix-text-secondary">{item.duration || 'N/A'}</td>
                      <td className="px-4 py-3 border-b border-netflix-light-gray text-netflix-text-secondary max-w-[150px] truncate">{item.country || 'N/A'}</td>
                      <td className="px-4 py-3 border-b border-netflix-light-gray text-netflix-text-secondary max-w-[200px] truncate">{item.listed_in || 'N/A'}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Pagination */}
        <div className="flex flex-col md:flex-row items-center justify-between mt-6 gap-4">
          <div className="flex items-center space-x-4">
            <span className="text-netflix-text-secondary text-sm">
              Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, sortedData.length)} of {sortedData.length.toLocaleString()} entries
            </span>
            <select
              value={itemsPerPage}
              onChange={(e) => {
                setItemsPerPage(Number(e.target.value));
                setCurrentPage(1);
              }}
              className="filter-select"
            >
              {ITEMS_PER_PAGE_OPTIONS.map((option) => (
                <option key={option} value={option}>{option} / page</option>
              ))}
            </select>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => setCurrentPage(1)}
              disabled={currentPage === 1}
              className="p-2 rounded bg-netflix-dark-gray text-netflix-text-secondary hover:text-white disabled:opacity-50 disabled:cursor-not-allowed"
            >
              First
            </button>
            <button
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="p-2 rounded bg-netflix-dark-gray text-netflix-text-secondary hover:text-white disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center space-x-1">
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                let page: number;
                if (totalPages <= 5) {
                  page = i + 1;
                } else if (currentPage <= 3) {
                  page = i + 1;
                } else if (currentPage >= totalPages - 2) {
                  page = totalPages - 4 + i;
                } else {
                  page = currentPage - 2 + i;
                }

                return (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`w-8 h-8 rounded ${
                      currentPage === page
                        ? 'bg-netflix-red text-white'
                        : 'bg-netflix-dark-gray text-netflix-text-secondary hover:text-white'
                    }`}
                  >
                    {page}
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="p-2 rounded bg-netflix-dark-gray text-netflix-text-secondary hover:text-white disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => setCurrentPage(totalPages)}
              disabled={currentPage === totalPages}
              className="p-2 rounded bg-netflix-dark-gray text-netflix-text-secondary hover:text-white disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Last
            </button>
          </div>
        </div>
      </div>
    </Layout>
  );
}
