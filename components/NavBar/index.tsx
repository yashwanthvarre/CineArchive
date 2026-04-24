import {
  Badge,
  Button,
  Flex,
  Grid,
  Input,
  InputGroup,
  InputLeftElement,
  Select,
  Stack,
  Text,
} from "@chakra-ui/react";
import { ALL_FILTER_VALUE, SortOption } from "../../utils/movieFilters";

interface NavBarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  selectedLanguage: string;
  onLanguageChange: (value: string) => void;
  selectedIndustry: string;
  onIndustryChange: (value: string) => void;
  selectedTag: string;
  onTagChange: (value: string) => void;
  sortBy: SortOption;
  onSortChange: (value: SortOption) => void;
  resultsCount: number;
  totalCount: number;
  languages: string[];
  industries: string[];
  tags: string[];
}

const NavBar = ({
  searchQuery,
  onSearchChange,
  selectedLanguage,
  onLanguageChange,
  selectedIndustry,
  onIndustryChange,
  selectedTag,
  onTagChange,
  sortBy,
  onSortChange,
  resultsCount,
  totalCount,
  languages,
  industries,
  tags,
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

        <Stack spacing={3} minW={{ base: "100%", lg: "500px" }}>
          <InputGroup size="lg">
            <InputLeftElement pointerEvents="none" color="gray.400">
              <Text as="span" fontSize="lg">
                ⌕
              </Text>
            </InputLeftElement>
            <Input
              value={searchQuery}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Search by movie, title, overview, or theme"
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
          <Grid
            templateColumns={{ base: "1fr", md: "repeat(2, minmax(0, 1fr))" }}
            gap={3}
          >
            <Select
              value={selectedLanguage}
              onChange={(event) => onLanguageChange(event.target.value)}
              bg="whiteAlpha.100"
              borderColor="whiteAlpha.300"
              aria-label="Filter by language"
            >
              <option value={ALL_FILTER_VALUE}>All languages</option>
              {languages.map((language) => (
                <option key={language} value={language}>
                  {language}
                </option>
              ))}
            </Select>
            <Select
              value={selectedIndustry}
              onChange={(event) => onIndustryChange(event.target.value)}
              bg="whiteAlpha.100"
              borderColor="whiteAlpha.300"
              aria-label="Filter by industry"
            >
              <option value={ALL_FILTER_VALUE}>All industries</option>
              {industries.map((industry) => (
                <option key={industry} value={industry}>
                  {industry}
                </option>
              ))}
            </Select>
            <Select
              value={selectedTag}
              onChange={(event) => onTagChange(event.target.value)}
              bg="whiteAlpha.100"
              borderColor="whiteAlpha.300"
              aria-label="Filter by category"
            >
              <option value={ALL_FILTER_VALUE}>All categories</option>
              {tags.map((tag) => (
                <option key={tag} value={tag}>
                  {tag}
                </option>
              ))}
            </Select>
            <Select
              value={sortBy}
              onChange={(event) => onSortChange(event.target.value as SortOption)}
              bg="whiteAlpha.100"
              borderColor="whiteAlpha.300"
              aria-label="Sort movies"
            >
              <option value="featured">Featured first</option>
              <option value="rating">Highest rated</option>
              <option value="latest">Latest release</option>
              <option value="title">Alphabetical</option>
            </Select>
          </Grid>
          <Text color="gray.300" fontSize="sm">
            Showing {resultsCount} of {totalCount} films
          </Text>
          <Button
            alignSelf="flex-start"
            size="sm"
            variant="outline"
            borderColor="whiteAlpha.300"
            color="gray.100"
            _hover={{ bg: "whiteAlpha.100" }}
            onClick={() => {
              onSearchChange("");
              onLanguageChange(ALL_FILTER_VALUE);
              onIndustryChange(ALL_FILTER_VALUE);
              onTagChange(ALL_FILTER_VALUE);
              onSortChange("featured");
            }}
          >
            Reset filters
          </Button>
        </Stack>
      </Flex>
    </Flex>
  );
};

export default NavBar;
