import { useMemo } from 'react';
import { Film, Globe, Star, Folder, Calendar, TrendingUp, Clock, Tv } from 'lucide-react';
import { Layout } from '../components/layout';
import { EmptyState } from '../components/ui';
import { useData } from '../hooks/useData';
import { generateInsights } from '../utils/insights';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  film: Film,
  globe: Globe,
  star: Star,
  folder: Folder,
  calendar: Calendar,
  'trending-up': TrendingUp,
  clock: Clock,
  tv: Tv,
};

export default function Insights() {
  const { filteredData, loading, isDataLoaded } = useData();

  const insights = useMemo(() => {
    return generateInsights(filteredData);
  }, [filteredData]);

  if (!isDataLoaded) {
    return (
      <Layout>
        <div className="max-w-7xl mx-auto px-4 py-12">
          <EmptyState
            title="No Data Loaded"
            description="Please upload the dataset on the Dashboard page first to generate insights."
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
            <div className="grid md:grid-cols-2 gap-6">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-48 bg-netflix-dark-gray rounded-xl"></div>
              ))}
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Key Insights
          </h1>
          <p className="text-netflix-text-secondary max-w-2xl mx-auto text-lg">
            Automatically generated insights from your Netflix content analysis.
            These insights reveal patterns and trends in the streaming platform's library.
          </p>
        </div>

        {/* Insights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {insights.map((insight, index) => {
            const IconComponent = iconMap[insight.icon] || Film;
            return (
              <div
                key={index}
                className="bg-netflix-dark-gray border border-netflix-light-gray rounded-xl p-6 card-hover animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-start space-x-4">
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: `${insight.color}20` }}
                  >
                    <IconComponent
                      className="w-7 h-7"
                      style={{ color: insight.color }}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-netflix-text-secondary text-sm uppercase tracking-wide mb-1">
                      {insight.title}
                    </p>
                    <h3
                      className="text-2xl font-bold mb-2"
                      style={{ color: insight.color }}
                    >
                      {insight.value}
                    </h3>
                    <p className="text-netflix-text-secondary text-sm leading-relaxed">
                      {insight.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Summary Section */}
        <div className="mt-12 bg-gradient-to-r from-netflix-red/20 to-purple-900/20 border border-netflix-light-gray rounded-xl p-8">
          <h2 className="text-2xl font-bold text-white mb-6">Analysis Summary</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Content Strategy Insights</h3>
              <ul className="space-y-3 text-netflix-text-secondary">
                <li className="flex items-start space-x-2">
                  <div className="w-2 h-2 rounded-full bg-netflix-red mt-2"></div>
                  <span>Netflix focuses primarily on movie content, representing the majority of their library.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <div className="w-2 h-2 rounded-full bg-netflix-red mt-2"></div>
                  <span>Content acquisition has significantly increased since 2015, reflecting streaming competition.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <div className="w-2 h-2 rounded-full bg-netflix-red mt-2"></div>
                  <span>International content is growing, with diverse country representation.</span>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Viewer Recommendations</h3>
              <ul className="space-y-3 text-netflix-text-secondary">
                <li className="flex items-start space-x-2">
                  <div className="w-2 h-2 rounded-full bg-green-500 mt-2"></div>
                  <span>TV shows tend to be limited series, ideal for quick viewing experiences.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <div className="w-2 h-2 rounded-full bg-green-500 mt-2"></div>
                  <span>Family-friendly content is well-represented with TV-MA and TV-14 ratings.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <div className="w-2 h-2 rounded-full bg-green-500 mt-2"></div>
                  <span>Genre diversity ensures content for all viewer preferences.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Data Quality Note */}
        <div className="mt-8 text-center text-netflix-text-secondary text-sm">
          <p>
            Insights are generated automatically from the uploaded dataset.
          </p>
          <p className="mt-1">
            Filter the data on the Dashboard to see insights for specific subsets.
          </p>
        </div>
      </div>
    </Layout>
  );
}
