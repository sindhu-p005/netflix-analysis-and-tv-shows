import { Code, Database, Palette, GitBranch, ExternalLink } from 'lucide-react';
import { Layout } from '../components/layout';

const technologies = [
  {
    name: 'React',
    description: 'A JavaScript library for building user interfaces with component-based architecture.',
    icon: Code,
    color: '#61DAFB',
  },
  {
    name: 'Vite',
    description: 'Next-generation frontend tooling with lightning-fast HMR and optimized builds.',
    icon: Code,
    color: '#646CFF',
  },
  {
    name: 'Tailwind CSS',
    description: 'A utility-first CSS framework for rapidly building custom designs.',
    icon: Palette,
    color: '#06B6D4',
  },
  {
    name: 'Recharts',
    description: 'A composable charting library built on React components for data visualization.',
    icon: Database,
    color: '#E50914',
  },
  {
    name: 'PapaParse',
    description: 'The fastest in-browser CSV parser for JavaScript.',
    icon: Database,
    color: '#10B981',
  },
  {
    name: 'React Router',
    description: 'Declarative routing for React applications with dynamic routing.',
    icon: GitBranch,
    color: '#F59E0B',
  },
  {
    name: 'Lucide Icons',
    description: 'Beautiful & consistent icon toolkit made by the community.',
    icon: Palette,
    color: '#EC4899',
  },
  {
    name: 'TypeScript',
    description: 'JavaScript with syntax for types for better developer experience.',
    icon: Code,
    color: '#3178C6',
  },
];

const features = [
  'Real-time data filtering and analysis',
  'Interactive and responsive charts',
  'Dark theme inspired by Netflix',
  'CSV file upload and parsing',
  'Data export functionality',
  'Mobile-friendly responsive design',
  'Automated insight generation',
  'Efficient client-side processing',
];

export default function About() {
  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Project Description */}
        <section className="mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            About This Project
          </h1>
          <div className="bg-netflix-dark-gray border border-netflix-light-gray rounded-xl p-8">
            <p className="text-netflix-text-secondary text-lg leading-relaxed mb-6">
              This project is a comprehensive data analysis dashboard for Netflix's content library.
              It provides interactive visualizations and insights to help understand the content
              distribution, trends, and patterns on the world's leading streaming platform.
            </p>
            <p className="text-netflix-text-secondary text-lg leading-relaxed">
              Designed as a college data analytics project, this application demonstrates the
              power of modern web technologies for processing and visualizing large datasets.
              Users can upload the Netflix dataset and explore it through interactive charts,
              filters, and automatically generated insights.
            </p>
          </div>
        </section>

        {/* Dataset Source */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-white mb-6">Dataset Source</h2>
          <div className="bg-netflix-dark-gray border border-netflix-light-gray rounded-xl p-6">
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 rounded-lg bg-netflix-red/20 flex items-center justify-center flex-shrink-0">
                <Database className="w-6 h-6 text-netflix-red" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-2">Netflix Movies and TV Shows</h3>
                <p className="text-netflix-text-secondary mb-4">
                  This dataset contains comprehensive information about movies and TV shows
                  available on Netflix as of 2021, including details like cast, directors,
                  ratings, release years, and more.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-netflix-light-gray rounded-full text-sm text-netflix-text-secondary">
                    8,800+ records
                  </span>
                  <span className="px-3 py-1 bg-netflix-light-gray rounded-full text-sm text-netflix-text-secondary">
                    12 data columns
                  </span>
                  <span className="px-3 py-1 bg-netflix-light-gray rounded-full text-sm text-netflix-text-secondary">
                    Updated 2021
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Technologies Used */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-white mb-6">Technologies Used</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {technologies.map((tech, index) => (
              <div
                key={index}
                className="bg-netflix-dark-gray border border-netflix-light-gray rounded-xl p-4 flex items-start space-x-4 card-hover animate-fade-in"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: `${tech.color}20` }}
                >
                  <tech.icon className="w-5 h-5" style={{ color: tech.color }} />
                </div>
                <div>
                  <h3 className="font-semibold text-white">{tech.name}</h3>
                  <p className="text-netflix-text-secondary text-sm">{tech.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Features */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-white mb-6">Key Features</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {features.map((feature, index) => (
              <div
                key={index}
                className="flex items-center space-x-3"
              >
                <div className="w-2 h-2 rounded-full bg-netflix-red"></div>
                <span className="text-netflix-text-secondary">{feature}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Author Section */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-white mb-6">Author</h2>
          <div className="bg-netflix-dark-gray border border-netflix-light-gray rounded-xl p-6">
            <div className="flex items-center space-x-6">
              <div className="w-20 h-20 rounded-full bg-netflix-red flex items-center justify-center">
                <span className="text-3xl font-bold text-white">NA</span>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white mb-1">Netflix Analytics Team</h3>
                <p className="text-netflix-text-secondary mb-3">
                  College Data Analytics Project
                </p>
                <p className="text-netflix-text-secondary text-sm">
                  This project was created as part of a data analytics curriculum to
                  demonstrate proficiency in web development and data visualization.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* GitHub Repository */}
        <section>
          <h2 className="text-2xl font-bold text-white mb-6">Repository</h2>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="block bg-netflix-dark-gray border border-netflix-light-gray rounded-xl p-6 hover:border-netflix-red transition-colors"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-lg bg-netflix-light-gray flex items-center justify-center">
                  <GitBranch className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">GitHub Repository</h3>
                  <p className="text-netflix-text-secondary text-sm">
                    View source code and contribute
                  </p>
                </div>
              </div>
              <ExternalLink className="w-5 h-5 text-netflix-text-secondary" />
            </div>
          </a>
        </section>

        {/* Footer */}
        <div className="mt-16 pt-8 border-t border-netflix-light-gray text-center">
          <p className="text-netflix-text-secondary text-sm">
            Netflix Movies & TV Shows Analysis - College Data Analytics Project
          </p>
          <p className="text-netflix-text-secondary text-sm mt-2">
            Built with React, Vite, Tailwind CSS, and Recharts
          </p>
        </div>
      </div>
    </Layout>
  );
}
