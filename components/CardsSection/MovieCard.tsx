import {
  Badge,
  Card,
  CardBody,
  CardHeader,
  Flex,
  HStack,
  Image,
  Stack,
  Text,
} from "@chakra-ui/react";
import { Movie } from "../../types/movie";

interface MovieCardProps {
  movie: Movie;
}

const MovieCard = ({ movie }: MovieCardProps) => {
  return (
    <Card
      height="100%"
      bg="whiteAlpha.100"
      border="1px solid"
      borderColor="whiteAlpha.200"
      borderRadius="2xl"
      overflow="hidden"
      transition="transform 0.2s ease, box-shadow 0.2s ease"
      _hover={{ transform: "translateY(-4px)", boxShadow: "2xl" }}
    >
      <CardHeader pb={0}>
        <Flex alignItems="center" justifyContent="space-between" gap={3}>
          <Text color="white" fontWeight="bold" fontSize="lg">
            {movie.name}
          </Text>
          <Badge colorScheme="yellow" borderRadius="full" px={2.5} py={1}>
            {movie.rating.toFixed(1)}
          </Badge>
        </Flex>
      </CardHeader>
      <CardBody display="flex" flexDirection="column" gap={4}>
        <Flex justifyContent="center">
          <Image
            borderRadius="xl"
            src={movie.poster}
            alt={`${movie.title} poster`}
            objectFit="cover"
            width="100%"
            height="280px"
          />
        </Flex>
        <Stack spacing={2}>
          <Text color="gray.100" fontSize="sm" fontWeight="semibold">
            {movie.title}
          </Text>
          <HStack spacing={2} flexWrap="wrap">
            <Badge colorScheme="blue" borderRadius="full" px={2}>
              {movie.year}
            </Badge>
            <Badge colorScheme="teal" borderRadius="full" px={2}>
              {movie.language}
            </Badge>
            <Badge colorScheme="pink" borderRadius="full" px={2}>
              {movie.industry}
            </Badge>
          </HStack>
          <Text color="gray.300" fontSize="sm" noOfLines={4}>
            {movie.overview}
          </Text>
          <HStack spacing={2} flexWrap="wrap">
            {movie.tags.map((tag) => (
              <Badge key={tag} variant="subtle" colorScheme="gray" px={2}>
                {tag}
              </Badge>
            ))}
          </HStack>
        </Stack>
      </CardBody>
    </Card>
  );
};

export default MovieCard;
