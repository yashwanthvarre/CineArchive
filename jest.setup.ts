import "@testing-library/jest-dom";

// Chakra's <Image> updates state when jsdom "loads" a poster, outside any user action.
// That act() warning is noise here; real errors still surface.
const originalError = console.error;
beforeAll(() => {
  jest.spyOn(console, "error").mockImplementation((msg, ...rest) => {
    if (typeof msg === "string" && msg.includes("not wrapped in act")) return;
    originalError(msg, ...rest);
  });
});
afterAll(() => jest.restoreAllMocks());
