import {
  Badge,
  Box,
  Flex,
  Heading,
  SimpleGrid,
  Stack,
  Text,
} from "@chakra-ui/react";
import MovieCard from "./MovieCard";

interface Movie {
  name: string;
  title: string;
  poster: string;
  rating: number;
  overview: string;
}

interface CardsSectionProps {
  movies: Movie[];
  searchQuery: string;
}

const CardsSection = ({ movies, searchQuery }: CardsSectionProps) => {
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
            <Box
              alignSelf="stretch"
              minW={{ base: "100%", md: "240px" }}
              borderRadius="2xl"
              bgImage={`linear-gradient(rgba(0,0,0,0.2), rgba(0,0,0,0.7)), url(${featuredMovie.poster})`}
              bgSize="cover"
              bgPosition="center"
              minH={{ base: "240px", md: "100%" }}
            />
          </Flex>
        ) : null}

        <Stack spacing={2}>
          <Heading color="white" size="lg">
            {searchQuery ? "Search results" : "Curated collection"}
          </Heading>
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
