import {
  Badge,
  Flex,
  Input,
  InputGroup,
  InputLeftElement,
  Stack,
  Text,
} from "@chakra-ui/react";
import { Search2Icon } from "@chakra-ui/icons";

interface NavBarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  resultsCount: number;
  totalCount: number;
}

const NavBar = ({
  searchQuery,
  onSearchChange,
  resultsCount,
  totalCount,
}: NavBarProps) => {
  return (
    <Flex
      as="header"
      bgGradient="linear(to-r, gray.900, black, gray.800)"
      color="white"
      px={{ base: 4, md: 8 }}
      py={{ base: 5, md: 6 }}
      justifyContent="center"
      borderBottom="1px solid"
      borderColor="whiteAlpha.200"
      boxShadow="lg"
    >
      <Flex
        width="100%"
        maxW="1200px"
        alignItems={{ base: "stretch", lg: "center" }}
        justifyContent="space-between"
        gap={6}
        flexDirection={{ base: "column", lg: "row" }}
      >
        <Stack spacing={2} maxW="640px">
          <Badge
            width="fit-content"
            px={3}
            py={1}
            borderRadius="full"
            colorScheme="yellow"
            textTransform="uppercase"
            letterSpacing="0.08em"
          >
            Portfolio Showcase
          </Badge>
          <Text fontWeight="black" fontSize={{ base: "3xl", md: "4xl" }}>
            CineArchive
          </Text>
          <Text color="gray.300" maxW="560px">
            Discover iconic Indian films through a curated, responsive movie
            gallery with quick search and richer context for every title.
          </Text>
        </Stack>

        <Stack spacing={3} minW={{ base: "100%", lg: "360px" }}>
          <InputGroup size="lg">
            <InputLeftElement pointerEvents="none" color="gray.400">
              <Search2Icon />
            </InputLeftElement>
            <Input
              value={searchQuery}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Search by movie, title, or overview"
              bg="whiteAlpha.100"
              borderColor="whiteAlpha.300"
              _hover={{ borderColor: "whiteAlpha.400" }}
              _focusVisible={{
                borderColor: "yellow.300",
                boxShadow: "0 0 0 1px var(--chakra-colors-yellow-300)",
              }}
              aria-label="Search movies"
            />
          </InputGroup>
          <Text color="gray.300" fontSize="sm">
            Showing {resultsCount} of {totalCount} films
          </Text>
        </Stack>
      </Flex>
    </Flex>
  );
};

export default NavBar;
