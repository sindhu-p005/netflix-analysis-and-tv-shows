import { Link } from 'react-router-dom';
import { Film, Tv, BarChart3, Globe, Calendar, Layers } from 'lucide-react';
import { Layout } from '../components/layout';

const features = [
  { icon: Film, title: 'Movies Analysis', description: 'Analyze movie durations, genres, and ratings distribution' },
  { icon: Tv, title: 'TV Shows Analysis', description: 'Explore TV show seasons and content trends' },
  { icon: Globe, title: 'Country Insights', description: 'Discover content production by country' },
  { icon: Calendar, title: 'Timeline Trends', description: 'Track content additions over time' },
  { icon: Layers, title: 'Genre Distribution', description: 'Explore genre popularity and combinations' },
  { icon: BarChart3, title: 'Interactive Charts', description: 'Visualize data with beautiful interactive charts' },
];

const objectives = [
  'Understand the distribution of Movies vs TV Shows on Netflix',
  'Identify top content-producing countries and their growth patterns',
  'Analyze rating distributions across different content types',
  'Explore genre popularity and content categorization',
  'Track Netflix\'s content acquisition trends over time',
  'Generate actionable insights for content strategy analysis',
];

export default function Home() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-netflix-black via-netflix-dark-gray to-netflix-black"></div>
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-netflix-red/20 rounded-full blur-3xl animate-pulse-slow"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-900/20 rounded-full blur-3xl animate-pulse-slow"></div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <div className="mb-8 animate-fade-in">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-4" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
              <span className="text-netflix-red">NETFLIX</span>
              <span className="text-white"> ANALYTICS</span>
            </h1>
            <p className="text-xl md:text-2xl text-netflix-text-secondary max-w-2xl mx-auto">
              Comprehensive analysis of Movies and TV Shows on the world's leading streaming platform
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up">
            <Link to="/dashboard" className="btn-primary text-lg px-8 py-4">
              Explore Dashboard
            </Link>
            <Link to="/about" className="btn-secondary text-lg px-8 py-4">
              Learn More
            </Link>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-netflix-black to-transparent"></div>
      </section>

      {/* Project Overview */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Project Overview
            </h2>
            <p className="text-netflix-text-secondary max-w-3xl mx-auto text-lg">
              This project provides a comprehensive data analysis of Netflix's content library,
              offering insights into content distribution, trends, and patterns through
              interactive visualizations and detailed statistics.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-netflix-dark-gray border border-netflix-light-gray rounded-xl p-6 card-hover animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-lg bg-netflix-red/20 flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-netflix-red" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-netflix-text-secondary">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Objectives */}
      <section className="py-20 px-4 bg-netflix-dark-gray">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Analysis Objectives
            </h2>
          </div>

          <div className="space-y-4">
            {objectives.map((objective, index) => (
              <div
                key={index}
                className="flex items-start space-x-4 bg-netflix-black/50 rounded-lg p-4 animate-slide-up"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="w-8 h-8 rounded-full bg-netflix-red flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-sm">{index + 1}</span>
                </div>
                <p className="text-netflix-text-secondary text-lg leading-relaxed">
                  {objective}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dataset Information */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Dataset Information
              </h2>
              <p className="text-netflix-text-secondary text-lg mb-6">
                The analysis uses the Netflix Movies and TV Shows dataset, which contains
                comprehensive information about titles available on Netflix, including
                metadata such as cast, directors, ratings, and release dates.
              </p>
              <ul className="space-y-3 text-netflix-text-secondary">
                <li className="flex items-center space-x-2">
                  <div className="w-2 h-2 rounded-full bg-netflix-red"></div>
                  <span>Over 8,800 titles analyzed</span>
                </li>
                <li className="flex items-center space-x-2">
                  <div className="w-2 h-2 rounded-full bg-netflix-red"></div>
                  <span>12 data columns per record</span>
                </li>
                <li className="flex items-center space-x-2">
                  <div className="w-2 h-2 rounded-full bg-netflix-red"></div>
                  <span>Data from multiple countries and decades</span>
                </li>
                <li className="flex items-center space-x-2">
                  <div className="w-2 h-2 rounded-full bg-netflix-red"></div>
                  <span>Updated content categorization</span>
                </li>
              </ul>
              <Link to="/explorer" className="btn-primary inline-block mt-8">
                Explore Dataset
              </Link>
            </div>
            <div className="bg-netflix-dark-gray border border-netflix-light-gray rounded-xl p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Data Columns</h3>
              <div className="grid grid-cols-2 gap-3">
                {['show_id', 'type', 'title', 'director', 'cast', 'country', 'date_added', 'release_year', 'rating', 'duration', 'listed_in', 'description'].map((col) => (
                  <div key={col} className="bg-netflix-black/50 rounded px-3 py-2">
                    <code className="text-netflix-red text-sm">{col}</code>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-netflix-red/20 to-purple-900/20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Explore?
          </h2>
          <p className="text-netflix-text-secondary text-lg mb-8">
            Upload your Netflix dataset and start discovering insights about your favorite streaming content.
          </p>
          <Link to="/dashboard" className="btn-primary text-lg px-8 py-4 inline-flex items-center space-x-2">
            <span>Get Started</span>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </div>
      </section>
    </Layout>
  );
}
