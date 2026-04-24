import {
  Badge,
  Button,
  Flex,
  Heading,
  SimpleGrid,
  Stack,
  Text,
} from "@chakra-ui/react";
import { Movie } from "../../types/movie";
import MovieCard from "./MovieCard";

interface CardsSectionProps {
  movies: Movie[];
  searchQuery: string;
  hasActiveFilters: boolean;
  onClearFilters: () => void;
}

const CardsSection = ({
  movies,
  searchQuery,
  hasActiveFilters,
  onClearFilters,
}: CardsSectionProps) => {
  const featuredMovie = movies.reduce<Movie | null>((topMovie, currentMovie) => {
    if (!topMovie || currentMovie.rating > topMovie.rating) {
      return currentMovie;
    }

    return topMovie;
  }, null);

  return (
    <Flex
      as="main"
      minHeight="100vh"
      bgGradient="linear(to-b, gray.950, gray.900, gray.800)"
      flexDirection="column"
      alignItems="center"
      padding={{ base: "1rem", md: "2rem" }}
    >
      <Stack width="100%" maxW="1200px" spacing={8}>
        {featuredMovie ? (
          <Flex
            borderRadius="3xl"
            overflow="hidden"
            bg="whiteAlpha.100"
            border="1px solid"
            borderColor="whiteAlpha.200"
            p={{ base: 6, md: 8 }}
            gap={5}
            flexDirection={{ base: "column", md: "row" }}
            boxShadow="2xl"
          >
            <Stack spacing={4} flex="1">
              <Badge width="fit-content" colorScheme="yellow" px={3} py={1}>
                Featured pick
              </Badge>
              <Heading color="white" size="xl">
                {featuredMovie.title}
              </Heading>
              <Text color="gray.200" maxW="720px">
                {featuredMovie.overview}
              </Text>
              <Text color="yellow.200" fontWeight="bold">
                IMDb-inspired rating: {featuredMovie.rating.toFixed(1)} / 10
              </Text>
            </Stack>
            <Flex
              direction="column"
              justify="space-between"
              gap={4}
              minW={{ base: "100%", md: "280px" }}
            >
              <Flex gap={2} flexWrap="wrap">
                <Badge colorScheme="blue" borderRadius="full" px={2}>
                  {featuredMovie.year}
                </Badge>
                <Badge colorScheme="teal" borderRadius="full" px={2}>
                  {featuredMovie.language}
                </Badge>
                <Badge colorScheme="pink" borderRadius="full" px={2}>
                  {featuredMovie.industry}
                </Badge>
              </Flex>
              <Flex gap={2} flexWrap="wrap">
                {featuredMovie.tags.map((tag) => (
                  <Badge key={tag} variant="subtle" colorScheme="gray" px={2}>
                    {tag}
                  </Badge>
                ))}
              </Flex>
              <Flex
                flex="1"
                borderRadius="2xl"
                bgImage={`linear-gradient(rgba(0,0,0,0.2), rgba(0,0,0,0.7)), url(${featuredMovie.poster})`}
                bgSize="cover"
                bgPosition="center"
                minH={{ base: "240px", md: "280px" }}
              />
            </Flex>
          </Flex>
        ) : null}

        <Stack spacing={2}>
          <Flex
            justifyContent="space-between"
            alignItems={{ base: "flex-start", md: "center" }}
            gap={4}
            flexDirection={{ base: "column", md: "row" }}
          >
            <Heading color="white" size="lg">
              {searchQuery ? "Search results" : "Curated collection"}
            </Heading>
            <Flex gap={3} flexWrap="wrap">
              <Badge colorScheme="green" px={3} py={1} borderRadius="full">
                {movies.length} visible titles
              </Badge>
              {featuredMovie ? (
                <Badge colorScheme="purple" px={3} py={1} borderRadius="full">
                  Top rating {featuredMovie.rating.toFixed(1)}
                </Badge>
              ) : null}
            </Flex>
          </Flex>
          <Text color="gray.300">
            {searchQuery
              ? `Results for "${searchQuery.trim()}"`
              : "A handpicked catalog of modern favorites and all-time classics."}
          </Text>
        </Stack>

        {movies.length === 0 ? (
          <Flex
            borderRadius="2xl"
            border="1px dashed"
            borderColor="whiteAlpha.300"
            bg="whiteAlpha.50"
            py={16}
            px={6}
            alignItems="center"
            justifyContent="center"
          >
            <Stack spacing={2} textAlign="center">
              <Heading color="white" size="md">
                No matches found
              </Heading>
              <Text color="gray.300">
                Try another title or keyword from a movie description.
              </Text>
              {hasActiveFilters ? (
                <Button
                  alignSelf="center"
                  size="sm"
                  colorScheme="yellow"
                  variant="outline"
                  onClick={onClearFilters}
                >
                  Clear all filters
                </Button>
              ) : null}
            </Stack>
          </Flex>
        ) : null}

        <SimpleGrid
          columns={{ base: 1, sm: 2, md: 3, lg: 4 }}
          spacing={6}
          width="100%"
        >
          {movies.map((movie) => (
            <MovieCard key={movie.name} movie={movie} />
          ))}
        </SimpleGrid>
      </Stack>
    </Flex>
  );
};

export default CardsSection;
