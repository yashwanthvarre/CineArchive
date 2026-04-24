import Head from "next/head";
import { useState } from "react";
import CardsSection from "../components/CardsSection";
import NavBar from "../components/NavBar";
import moviesData from "../data/movies.json";
import { Movie } from "../types/movie";
import {
  ALL_FILTER_VALUE,
  buildMovieOptions,
  filterAndSortMovies,
  SortOption,
} from "../utils/movieFilters";

export default function Home() {
  const movies = moviesData as Movie[];
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLanguage, setSelectedLanguage] = useState(ALL_FILTER_VALUE);
  const [selectedIndustry, setSelectedIndustry] = useState(ALL_FILTER_VALUE);
  const [selectedTag, setSelectedTag] = useState(ALL_FILTER_VALUE);
  const [sortBy, setSortBy] = useState<SortOption>("featured");

  const { languages, industries, tags } = buildMovieOptions(movies);
  const filteredMovies = filterAndSortMovies({
    movies,
    searchQuery,
    selectedLanguage,
    selectedIndustry,
    selectedTag,
    sortBy,
  });

  const hasActiveFilters =
    Boolean(searchQuery.trim()) ||
    selectedLanguage !== ALL_FILTER_VALUE ||
    selectedIndustry !== ALL_FILTER_VALUE ||
    selectedTag !== ALL_FILTER_VALUE;

  const handleClearFilters = () => {
    setSearchQuery("");
    setSelectedLanguage(ALL_FILTER_VALUE);
    setSelectedIndustry(ALL_FILTER_VALUE);
    setSelectedTag(ALL_FILTER_VALUE);
    setSortBy("featured");
  };

  return (
    <>
      <Head>
        <title>CineArchive | Discover iconic Indian cinema</title>
        <meta
          name="description"
          content="Browse a curated collection of iconic Indian films with search, featured picks, and responsive movie cards."
        />
      </Head>
      <NavBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedLanguage={selectedLanguage}
        onLanguageChange={setSelectedLanguage}
        selectedIndustry={selectedIndustry}
        onIndustryChange={setSelectedIndustry}
        selectedTag={selectedTag}
        onTagChange={setSelectedTag}
        sortBy={sortBy}
        onSortChange={setSortBy}
        resultsCount={filteredMovies.length}
        totalCount={movies.length}
        languages={languages}
        industries={industries}
        tags={tags}
      />
      <CardsSection
        movies={filteredMovies}
        searchQuery={searchQuery}
        hasActiveFilters={hasActiveFilters}
        onClearFilters={handleClearFilters}
      />
    </>
  );
}
