import type { NetflixTitle } from '../types/netflix';

export interface Insight {
  title: string;
  value: string;
  description: string;
  icon: string;
  color: string;
}

/* Generate automatic insights from the dataset */
export function generateInsights(data: NetflixTitle[]): Insight[] {
  if (data.length === 0) return [];

  const insights: Insight[] = [];

  // Movies vs TV Shows percentage
  const movies = data.filter(item => item.type === 'Movie').length;
  const tvShows = data.filter(item => item.type === 'TV Show').length;
  const moviePercentage = ((movies / data.length) * 100).toFixed(1);
  insights.push({
    title: 'Content Distribution',
    value: `${moviePercentage}% Movies`,
    description: `Out of ${data.length.toLocaleString()} titles, ${movies.toLocaleString()} are movies and ${tvShows.toLocaleString()} are TV shows.`,
    icon: 'film',
    color: '#E50914',
  });

  // Country with most titles
  const countryCount: Record<string, number> = {};
  data.forEach(item => {
    if (item.country) {
      item.country.split(',').forEach(c => {
        const trimmed = c.trim();
        if (trimmed) {
          countryCount[trimmed] = (countryCount[trimmed] || 0) + 1;
        }
      });
    }
  });
  const topCountry = Object.entries(countryCount).sort((a, b) => b[1] - a[1])[0];
  if (topCountry) {
    insights.push({
      title: 'Top Content Producer',
      value: topCountry[0],
      description: `${topCountry[0]} leads with ${topCountry[1].toLocaleString()} titles, representing ${((topCountry[1] / data.length) * 100).toFixed(1)}% of all content.`,
      icon: 'globe',
      color: '#5642C1',
    });
  }

  // Most common rating
  const ratingCount: Record<string, number> = {};
  data.forEach(item => {
    if (item.rating) {
      ratingCount[item.rating] = (ratingCount[item.rating] || 0) + 1;
    }
  });
  const topRating = Object.entries(ratingCount).sort((a, b) => b[1] - a[1])[0];
  if (topRating) {
    insights.push({
      title: 'Most Common Rating',
      value: topRating[0],
      description: `${topRating[0]} is the most frequent rating with ${topRating[1].toLocaleString()} titles (${((topRating[1] / data.length) * 100).toFixed(1)}%).`,
      icon: 'star',
      color: '#F59E0B',
    });
  }

  // Most popular genre
  const genreCount: Record<string, number> = {};
  data.forEach(item => {
    if (item.listed_in) {
      item.listed_in.split(',').forEach(g => {
        const trimmed = g.trim();
        if (trimmed) {
          genreCount[trimmed] = (genreCount[trimmed] || 0) + 1;
        }
      });
    }
  });
  const topGenre = Object.entries(genreCount).sort((a, b) => b[1] - a[1])[0];
  if (topGenre) {
    insights.push({
      title: 'Top Genre',
      value: topGenre[0],
      description: `${topGenre[0]} is the most popular genre with ${topGenre[1].toLocaleString()} titles.`,
      icon: 'folder',
      color: '#10B981',
    });
  }

  // Peak release years
  const yearCount: Record<number, number> = {};
  data.forEach(item => {
    if (item.release_year) {
      yearCount[item.release_year] = (yearCount[item.release_year] || 0) + 1;
    }
  });
  const sortedYears = Object.entries(yearCount)
    .map(([year, count]) => ({ year: parseInt(year), count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 3);
  if (sortedYears.length > 0) {
    insights.push({
      title: 'Peak Release Years',
      value: sortedYears.map(y => y.year).join(', '),
      description: `The years ${sortedYears.map(y => `${y.year} (${y.count.toLocaleString()})`).join(', ')} saw the most content releases.`,
      icon: 'calendar',
      color: '#EC4899',
    });
  }

  // Trends after 2015
  const before2015 = data.filter(item => item.release_year < 2015).length;
  const after2015 = data.filter(item => item.release_year >= 2015).length;
  const growth = after2015 / (before2015 || 1);
  insights.push({
    title: 'Recent Growth',
    value: `${growth.toFixed(1)}x Increase`,
    description: `Content released after 2015 (${after2015.toLocaleString()}) is ${growth.toFixed(1)} times higher than before 2015 (${before2015.toLocaleString()}).`,
    icon: 'trending-up',
    color: '#3B82F6',
  });

  // Average duration for movies
  const movieDurations: number[] = [];
  data.forEach(item => {
    if (item.type === 'Movie' && item.duration) {
      const match = item.duration.match(/(\d+)\s*min/);
      if (match) {
        movieDurations.push(parseInt(match[1]));
      }
    }
  });
  if (movieDurations.length > 0) {
    const avgDuration = Math.round(
      movieDurations.reduce((a, b) => a + b, 0) / movieDurations.length
    );
    insights.push({
      title: 'Average Movie Length',
      value: `${avgDuration} minutes`,
      description: `The average movie on Netflix is ${avgDuration} minutes long, based on ${movieDurations.length.toLocaleString()} movies.`,
      icon: 'clock',
      color: '#8B5CF6',
    });
  }

  // TV Show seasons distribution
  const seasonCounts: Record<string, number> = {};
  data.forEach(item => {
    if (item.type === 'TV Show' && item.duration) {
      const match = item.duration.match(/(\d+)\s*Season/);
      if (match) {
        const seasons = match[1];
        seasonCounts[seasons] = (seasonCounts[seasons] || 0) + 1;
      }
    }
  });
  const oneSeason = seasonCounts['1'] || 0;
  const totalTVShows = Object.values(seasonCounts).reduce((a, b) => a + b, 0);
  if (totalTVShows > 0) {
    insights.push({
      title: 'TV Show Longevity',
      value: `${((oneSeason / totalTVShows) * 100).toFixed(0)}% Single Season`,
      description: `${oneSeason.toLocaleString()} out of ${totalTVShows.toLocaleString()} TV shows have only 1 season, suggesting limited series are common.`,
      icon: 'tv',
      color: '#06B6D4',
    });
  }

  return insights;
}
