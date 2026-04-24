import Head from "next/head";
import { useState } from "react";
import CardsSection from "./CardsSection";
import NavBar from "./NavBar";
import moviesData from "../data/movies.json";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredMovies = moviesData.filter((movie) => {
    if (!normalizedQuery) {
      return true;
    }

    return [movie.name, movie.title, movie.overview]
      .join(" ")
      .toLowerCase()
      .includes(normalizedQuery);
  });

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
        resultsCount={filteredMovies.length}
        totalCount={moviesData.length}
      />
      <CardsSection movies={filteredMovies} searchQuery={searchQuery} />
    </>
  );
}
