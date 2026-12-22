// Adds custom jest-dom matchers (toBeInTheDocument, toHaveTextContent, ...) to Vitest's expect.
import '@testing-library/jest-dom/vitest';

import { beforeAll, afterEach, afterAll } from 'vitest';
import { server } from './src/mocks/node.js';
import { SAVED_LOCATIONS_KEY } from './src/hooks/useLocalStorage.js';

beforeAll(() => server.listen({ onUnhandledRequest: 'error' }));
afterEach(() => {
  server.resetHandlers();
  window.localStorage.removeItem(SAVED_LOCATIONS_KEY);
});
afterAll(() => server.close());
