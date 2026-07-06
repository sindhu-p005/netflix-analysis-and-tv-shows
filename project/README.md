# Netflix Movies & TV Shows Analysis

A professional web application for analyzing Netflix content data, built with modern web technologies. This project provides interactive visualizations and insights for understanding content distribution, trends, and patterns on the world's leading streaming platform.

## Features

- **Interactive Dashboard**: Real-time data filtering with dynamic chart updates
- **7 Visualization Types**: Pie, Line, Bar, Horizontal Bar, Area charts, and Histogram
- **KPI Cards**: Quick overview of key metrics
- **Dataset Explorer**: Browse, search, sort, and export data
- **Auto-Generated Insights**: Intelligent analysis of your dataset
- **Dark Theme**: Netflix-inspired design aesthetic
- **Fully Responsive**: Works on desktop, tablet, and mobile devices
- **Client-Side Processing**: No server required, all processing in browser

## Tech Stack

- **React 18** - UI library with component-based architecture
- **Vite** - Next-generation frontend tooling
- **TypeScript** - Type-safe JavaScript development
- **Tailwind CSS** - Utility-first CSS framework
- **Recharts** - Composable charting library
- **PapaParse** - Fast CSV parsing
- **React Router** - Client-side routing
- **Lucide React** - Beautiful icon set

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/netflix-analysis.git
cd netflix-analysis
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Dataset

The application requires a CSV file named `netflix_titles.csv` with the following columns:

| Column | Description |
|--------|-------------|
| show_id | Unique identifier for each title |
| type | "Movie" or "TV Show" |
| title | Title of the content |
| director | Director name(s) |
| cast | Cast members |
| country | Country of production |
| date_added | Date added to Netflix |
| release_year | Year of release |
| rating | Content rating (e.g., TV-MA, PG-13) |
| duration | Duration in minutes or seasons |
| listed_in | Genre categories |
| description | Brief description |

You can download the Netflix dataset from [Kaggle](https://www.kaggle.com/datasets/shivamb/netflix-shows).

## Usage

### Uploading Data

1. Navigate to the Dashboard page
2. Click on the upload area or drag and drop your CSV file
3. Wait for the data to be processed
4. Start exploring the visualizations

### Filtering Data

Use the filter panel on the Dashboard to:
- Filter by content type (Movies/TV Shows)
- Select specific release years
- Choose countries
- Filter by genre
- Select ratings
- Search by title

All charts update automatically when filters change.

### Exporting Data

In the Dataset Explorer:
1. Apply any desired filters
2. Click the "Export CSV" button
3. The filtered data will download as a CSV file

## Pages

### Home
- Project overview and objectives
- Feature highlights
- Dataset information
- Navigation to other pages
npm install
### Dashboard
- KPI summary cards
- Interactive filters
- All visualizations with dynamic updates
- Upload functionality

### Dataset Explorer
- Searchable data table
- Sorting by column
- Pagination
- CSV export

### Insights
- Auto-generated analysis insights
- Content distribution analysis
- Trend identification
- Summary recommendations

### About
- Project description
- Technology stack information
- Dataset source details
- Author information

## Charts Explained

1. **Content Distribution (Pie Chart)**
   - Shows the percentage split between Movies and TV Shows

2. **Titles by Year (Line Chart)**
   - Displays the number of titles released each year

3. **Top Countries (Bar Chart)**
   - Highlights the top 10 content-producing countries

4. **Ratings Distribution (Bar Chart)**
   - Shows how content is distributed across rating categories

5. **Top Genres (Horizontal Bar Chart)**
   - Displays the most popular genres on Netflix

6. **Monthly Additions (Area Chart)**
   - Shows when content was added to Netflix over time

7. **Duration Distribution (Histogram)**
   - Analyzes movie length distribution in buckets

## Project Structure

```
netflix-analysis/
├── public/
│   └── netflix-icon.svg
├── src/
│   ├── components/
│   │   ├── charts/        # Recharts visualizations
│   │   ├── layout/        # Header, Layout components
│   │   └── ui/            # Reusable UI components
│   ├── context/           # React context for data state
│   ├── hooks/             # Custom React hooks
│   ├── pages/             # Page components
│   ├── types/             # TypeScript definitions
│   ├── utils/             # Data processing utilities
│   ├── App.tsx            # Main application component
│   ├── index.css          # Tailwind CSS imports
│   └── main.tsx           # Application entry point
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

## Customization

### Changing Colors

Edit `tailwind.config.js` to modify the Netflix color scheme:

```javascript
colors: {
  netflix: {
    red: '#E50914',
    'red-dark': '#B20710',
    black: '#141414',
    'dark-gray': '#181818',
    // ...
  }
}
```

### Adding New Charts

1. Create a new component in `src/components/charts/`
2. Import Recharts components
3. Add data processing logic in `src/utils/dataProcessing.ts`
4. Import and use in Dashboard

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Tips

- For datasets larger than 10,000 records, consider:
  - Using pagination in the explorer
  - Limiting the year range in filters
  - Exporting filtered subsets

## License

This project is open source and available under the MIT License.

## Acknowledgments

- Netflix dataset from Kaggle
- Icons by Lucide
- Charts powered by Recharts
- Design inspired by Netflix

---

Built with love for data analytics enthusiasts.
