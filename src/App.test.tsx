import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { App } from './App';
import { server } from './mocks/node';
import { delay, http, HttpResponse } from 'msw';
import { baseOpenMeteoURL } from './features/search/open-meteo';
import type { SavedLocation } from './features/search/get-weather';
import { SAVED_LOCATIONS_KEY } from './hooks/useLocalStorage';

// Smoke test — proves the Vitest + RTL + jsdom + jest-dom setup works.
// Replace / expand with real behavior tests as you build the app (see TASK.md, Feature 8).
describe('App', () => {
  it('renders the starting heading', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: /weather dashboard/iu })).toBeInTheDocument();
  });

  it('renders searched city', async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.type(screen.getByRole('textbox'), 'minsk');
    await user.click(screen.getByRole('button', { name: /search/i }));
    expect(await screen.findByText(/minsk/i)).toBeInTheDocument();
  });

  it('removes city from saved locations', async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.type(screen.getByRole('textbox'), 'minsk');
    await user.click(screen.getByRole('button', { name: /search/i }));
    expect(await screen.findByText(/minsk/i)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /save/i }));
    await user.click(screen.getByRole('button', { name: /remove/i }));
    expect(screen.queryByRole('button', { name: /remove/i })).not.toBeInTheDocument();
  });

  it('prevents duplicate saved locations', async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.type(screen.getByRole('textbox'), 'minsk');
    await user.click(screen.getByRole('button', { name: /search/i }));
    expect(await screen.findByText(/minsk/i)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /save/i }));
    await user.click(screen.getByRole('button', { name: /save/i }));
    expect(screen.getAllByRole('button', { name: /remove/i })).toHaveLength(1);
  });

  it('refreshes weather for a saved location', async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.type(screen.getByRole('textbox'), 'minsk');
    await user.click(screen.getByRole('button', { name: /search/i }));
    expect(await screen.findByText(/minsk/i)).toHaveTextContent(/20/);
    await user.click(screen.getByRole('button', { name: /save/i }));
    server.use(
      http.get(baseOpenMeteoURL, () => {
        return HttpResponse.json({
          current_units: {
            time: 'iso8601',
            interval: 'seconds',
            temperature_2m: '°C',
            weather_code: 'wmo code',
          },
          current: {
            time: '2026-12-15T00:30',
            interval: 900,
            temperature_2m: 25,
            weather_code: 0,
          },
        });
      }),
    );
    await user.click(screen.getByRole('button', { name: /refresh/i }));
    expect(await screen.findByText(/25\.0°C/)).toBeInTheDocument();
  });

  it('restores saved locations from localStorage', () => {
    const savedLocation: SavedLocation[] = [
      {
        id: '625144',
        name: 'Minsk',
        latitude: 53.90019,
        longitude: 27.56653,
        units: 'metric',
        weather: { tempC: 20, code: 3, fetchedAt: 1797719792069 },
        status: 'success',
      },
    ];

    localStorage.setItem(SAVED_LOCATIONS_KEY, JSON.stringify(savedLocation));

    render(<App />);

    expect(screen.getByText(/minsk/i)).toBeInTheDocument();
    expect(screen.getByText(/20\.0°C/)).toBeInTheDocument();
  });

  it('handles invalid JSON in localStorage', () => {
    localStorage.setItem(SAVED_LOCATIONS_KEY, "{id: '625144',");

    render(<App />);

    expect(screen.getByText(/weather dashboard/i)).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /remove/i })).toBeNull();
  });

  it('shows error when refreshing a saved location', async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.type(screen.getByRole('textbox'), 'minsk');
    await user.click(screen.getByRole('button', { name: /search/i }));
    expect(await screen.findByText(/minsk/i)).toHaveTextContent(/20/);
    await user.click(screen.getByRole('button', { name: /save/i }));

    server.use(
      http.get(baseOpenMeteoURL, () =>
        HttpResponse.json({ error: true, reason: 'Server error' }, { status: 500 }),
      ),
    );

    await user.click(screen.getByRole('button', { name: /refresh/i }));
    expect(await screen.findByText(/server error/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /refresh/i })).toBeEnabled();
  });

  it('removes a saved location while refreshing', async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.type(screen.getByRole('textbox'), 'minsk');
    await user.click(screen.getByRole('button', { name: /search/i }));
    expect(await screen.findByText(/minsk/i)).toHaveTextContent(/20/);
    await user.click(screen.getByRole('button', { name: /save/i }));

    server.use(
      http.get(baseOpenMeteoURL, async () => {
        await delay(500);
        return HttpResponse.json({
          current_units: {
            time: 'iso8601',
            interval: 'seconds',
            temperature_2m: '°C',
            weather_code: 'wmo code',
          },
          current: {
            time: '2026-12-15T00:30',
            interval: 900,
            temperature_2m: 25,
            weather_code: 0,
          },
        });
      }),
    );

    await user.click(screen.getByRole('button', { name: /refresh/i }));
    expect(await screen.findByText(/loading/i)).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /refresh/i })).toBeDisabled();

    await user.click(screen.getByRole('button', { name: /remove/i }));
    await delay(500);
    expect(screen.queryByRole('button', { name: /remove/i })).toBeNull();
    expect(screen.queryByRole('button', { name: /refresh/i })).toBeNull();
  });

  it('refreshes multiple saved locations independently', () => {
    // localStorage.getItem
  });
});
