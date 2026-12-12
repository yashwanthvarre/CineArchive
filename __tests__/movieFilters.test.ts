import { ALL_FILTER_VALUE, buildMovieOptions, filterAndSortMovies, SortOption } from "../utils/movieFilters";
import { Movie } from "../types/movie";
import catalog from "../data/movies.json";

const movie = (over: Partial<Movie>): Movie => ({
  name: "Name",
  title: "Title",
  poster: "/p.jpg",
  rating: 7,
  overview: "",
  year: 2000,
  language: "Hindi",
  industry: "Bollywood",
  tags: [],
  ...over,
});

const MOVIES: Movie[] = [
  movie({ name: "Lagaan", title: "Lagaan", rating: 8.1, year: 2001, tags: ["Sports", "Drama"],
          overview: "Villagers challenge colonials to cricket." }),
  movie({ name: "Eega", title: "Eega", rating: 7.7, year: 2012, language: "Telugu", industry: "Tollywood",
          tags: ["Fantasy"] }),
  movie({ name: "Baahubali 2", title: "Baahubali 2: The Conclusion", rating: 8.2, year: 2017, language: "Telugu",
          industry: "Tollywood", tags: ["Action", "Drama"] }),
  movie({ name: "Queen", title: "Queen", rating: 8.1, year: 2014, tags: ["Drama", "Comedy"] }),
];

const run = (over: Partial<Parameters<typeof filterAndSortMovies>[0]> = {}) =>
  filterAndSortMovies({
    movies: MOVIES,
    searchQuery: "",
    selectedLanguage: ALL_FILTER_VALUE,
    selectedIndustry: ALL_FILTER_VALUE,
    selectedTag: ALL_FILTER_VALUE,
    sortBy: "featured",
    ...over,
  }).map((m) => m.name);

describe("buildMovieOptions", () => {
  it("returns sorted, de-duplicated filter values", () => {
    expect(buildMovieOptions(MOVIES)).toEqual({
      languages: ["Hindi", "Telugu"],
      industries: ["Bollywood", "Tollywood"],
      tags: ["Action", "Comedy", "Drama", "Fantasy", "Sports"],
    });
  });

  it("handles an empty catalog", () => {
    expect(buildMovieOptions([])).toEqual({ languages: [], industries: [], tags: [] });
  });
});

describe("filterAndSortMovies", () => {
  it("returns everything when no filters are set", () => {
    expect(run()).toHaveLength(MOVIES.length);
  });

  it("searches name, title, overview, language, industry and tags, case-insensitively", () => {
    expect(run({ searchQuery: "CRICKET" })).toEqual(["Lagaan"]);
    expect(run({ searchQuery: "conclusion" })).toEqual(["Baahubali 2"]);
    expect(run({ searchQuery: "tollywood" })).toEqual(["Baahubali 2", "Eega"]);
    expect(run({ searchQuery: "fantasy" })).toEqual(["Eega"]);
  });

  it("ignores surrounding whitespace in the query", () => {
    expect(run({ searchQuery: "   queen  " })).toEqual(["Queen"]);
  });

  it("combines language, industry and tag filters", () => {
    expect(run({ selectedLanguage: "Telugu" })).toEqual(["Baahubali 2", "Eega"]);
    expect(run({ selectedTag: "Drama", selectedLanguage: "Hindi" }).sort()).toEqual(["Lagaan", "Queen"]);
    expect(run({ selectedIndustry: "Bollywood", selectedTag: "Fantasy" })).toEqual([]);
  });

  it.each<[SortOption, string[]]>([
    ["rating", ["Baahubali 2", "Lagaan", "Queen", "Eega"]],
    ["latest", ["Baahubali 2", "Queen", "Eega", "Lagaan"]],
    ["title", ["Baahubali 2", "Eega", "Lagaan", "Queen"]],
  ])("sorts by %s", (sortBy, expected) => {
    expect(run({ sortBy })).toEqual(expected);
  });

  it("does not mutate the input array", () => {
    const before = MOVIES.map((m) => m.name);
    run({ sortBy: "title" });
    expect(MOVIES.map((m) => m.name)).toEqual(before);
  });
});

describe("catalog data", () => {
  const movies = catalog as Movie[];

  it("has unique names and complete metadata", () => {
    expect(new Set(movies.map((m) => m.name)).size).toBe(movies.length);
    for (const m of movies) {
      expect(m.title && m.poster && m.language && m.industry).toBeTruthy();
      expect(m.rating).toBeGreaterThan(0);
      expect(m.rating).toBeLessThanOrEqual(10);
      expect(m.year).toBeGreaterThan(1900);
      expect(m.tags.length).toBeGreaterThan(0);
    }
  });
});

describe("theme", () => {
  it("defines the gray.950 step the dark sections rely on", () => {
    // Regression: without it the gradient was dropped and white headings rendered on white
    const { theme } = require("../theme");
    expect(theme.colors.gray[950]).toBeDefined();
  });
});
