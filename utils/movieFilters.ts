import { Movie } from "../types/movie";

export type SortOption = "featured" | "rating" | "latest" | "title";

interface MovieFilterParams {
  movies: Movie[];
  searchQuery: string;
  selectedLanguage: string;
  selectedIndustry: string;
  selectedTag: string;
  sortBy: SortOption;
}

export const ALL_FILTER_VALUE = "all";

export const buildMovieOptions = (movies: Movie[]) => ({
  languages: Array.from(new Set(movies.map((movie) => movie.language))).sort(),
  industries: Array.from(new Set(movies.map((movie) => movie.industry))).sort(),
  tags: Array.from(new Set(movies.flatMap((movie) => movie.tags))).sort(),
});

export const filterAndSortMovies = ({
  movies,
  searchQuery,
  selectedLanguage,
  selectedIndustry,
  selectedTag,
  sortBy,
}: MovieFilterParams) => {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredMovies = movies.filter((movie) => {
    const matchesSearch =
      !normalizedQuery ||
      [
        movie.name,
        movie.title,
        movie.overview,
        movie.language,
        movie.industry,
        movie.tags.join(" "),
      ]
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery);

    const matchesLanguage =
      selectedLanguage === ALL_FILTER_VALUE || movie.language === selectedLanguage;
    const matchesIndustry =
      selectedIndustry === ALL_FILTER_VALUE || movie.industry === selectedIndustry;
    const matchesTag =
      selectedTag === ALL_FILTER_VALUE || movie.tags.includes(selectedTag);

    return matchesSearch && matchesLanguage && matchesIndustry && matchesTag;
  });

  const sortedMovies = [...filteredMovies].sort((leftMovie, rightMovie) => {
    if (sortBy === "rating" || sortBy === "featured") {
      return rightMovie.rating - leftMovie.rating;
    }

    if (sortBy === "latest") {
      return rightMovie.year - leftMovie.year;
    }

    return leftMovie.title.localeCompare(rightMovie.title);
  });

  return sortedMovies;
};
