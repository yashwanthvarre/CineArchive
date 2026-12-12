import { ChakraProvider } from "@chakra-ui/react";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Home from "../pages";
import { theme } from "../theme";
import catalog from "../data/movies.json";

const renderHome = () => render(<ChakraProvider theme={theme}><Home /></ChakraProvider>);
const count = () => screen.getByText(/^Showing \d+ of \d+ films$/).textContent;
const total = catalog.length;

describe("Home page", () => {
  it("shows the whole catalog initially", () => {
    renderHome();
    expect(count()).toBe(`Showing ${total} of ${total} films`);
    expect(screen.getByText("Curated collection")).toBeInTheDocument();
  });

  it("narrows results as the user searches", async () => {
    renderHome();
    await userEvent.type(screen.getByLabelText("Search movies"), "Lagaan");

    expect(count()).toBe(`Showing 1 of ${total} films`);
    expect(screen.getByText("Search results")).toBeInTheDocument();
    expect(screen.getByText('Results for "Lagaan"')).toBeInTheDocument();
  });

  it("filters by language", async () => {
    renderHome();
    const telugu = catalog.filter((m) => m.language === "Telugu").length;
    await userEvent.selectOptions(screen.getByLabelText("Filter by language"), "Telugu");
    expect(count()).toBe(`Showing ${telugu} of ${total} films`);
  });

  it("shows an empty state and clears filters from it", async () => {
    renderHome();
    await userEvent.type(screen.getByLabelText("Search movies"), "zzz-no-such-movie");

    expect(screen.getByText("No matches found")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Clear all filters" }));

    expect(screen.queryByText("No matches found")).not.toBeInTheDocument();
    expect(screen.getByLabelText("Search movies")).toHaveValue("");
    expect(count()).toBe(`Showing ${total} of ${total} films`);
  });

  it("reset button restores every control", async () => {
    renderHome();
    await userEvent.type(screen.getByLabelText("Search movies"), "drama");
    await userEvent.selectOptions(screen.getByLabelText("Sort movies"), "title");
    await userEvent.click(screen.getByRole("button", { name: "Reset filters" }));

    expect(screen.getByLabelText("Search movies")).toHaveValue("");
    expect(screen.getByLabelText("Sort movies")).toHaveValue("featured");
  });

  it("renders a poster with alt text for each visible movie", () => {
    renderHome();
    const posters = screen.getAllByRole("img").filter((img) => /poster$/.test(img.getAttribute("alt") || ""));
    expect(posters.length).toBeGreaterThanOrEqual(total);
  });
});
