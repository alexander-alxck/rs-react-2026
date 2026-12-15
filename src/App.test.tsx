import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { App } from './App';
import { server } from './mocks/node';
import { http, HttpResponse } from 'msw';
import { baseOpenMeteoURL } from './features/search/open-meteo';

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
});
