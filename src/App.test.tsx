import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { App } from './App';
import { ThemeProvider } from './components/ThemeProvider';
import { MemoryRouter } from 'react-router';
import { useCartStore } from './stores/cart-store';

// Smoke test — proves the Vitest + RTL + jsdom + jest-dom setup works.
// Replace / expand with real behavior tests as you build the app (see docs/TASK.md, Feature 8).

const addTwoCups = async (user: ReturnType<typeof userEvent.setup>) => {
  await user.click(screen.getAllByRole('button', { name: /добавить/iu })[0]);
  await user.click(screen.getAllByRole('button', { name: /добавить/iu })[0]);
};

const initApp = () => {
  localStorage.clear();
  const state = useCartStore.getInitialState();
  useCartStore.setState(state);

  render(
    <ThemeProvider>
      <MemoryRouter>
        <App />
      </MemoryRouter>
    </ThemeProvider>,
  );
};

describe('App', () => {
  beforeEach(() => initApp());

  it('renders the starting heading', () => {
    expect(screen.getByRole('heading', { name: /mini shop/iu })).toBeInTheDocument();
  });

  it('renders exact count of products and count of sum', async () => {
    const user = userEvent.setup();

    await user.click(screen.getAllByRole('button', { name: /добавить/iu })[0]);

    expect(screen.getByText(/Итого 12/iu)).toBeInTheDocument();
    expect(screen.getByText('Количество 1')).toBeInTheDocument();
  });

  it('renders double count of cup and exact count of sum', async () => {
    const user = userEvent.setup();

    await addTwoCups(user);

    expect(screen.getByText(/Итого 24/iu)).toBeInTheDocument();
    expect(screen.getByText(/Количество 2/iu)).toBeInTheDocument();
  });

  it('renders correct count and sum after decrease quantity', async () => {
    const user = userEvent.setup();

    await addTwoCups(user);

    await user.click(screen.getByRole('button', { name: '-' }));

    expect(screen.getByText(/Итого 12/iu)).toBeInTheDocument();
    expect(screen.getByText('Количество 1')).toBeInTheDocument();
  });

  it('renders empty cart after click remove button', async () => {
    const user = userEvent.setup();

    await user.click(screen.getAllByRole('button', { name: /добавить/iu })[0]);
    await user.click(screen.getAllByRole('button', { name: /удалить/iu })[0]);

    expect(screen.getByText('Итого 0')).toBeInTheDocument();
    expect(screen.getByText('Количество 0')).toBeInTheDocument();

    expect(screen.queryByText(/название: кружка/iu)).toBeNull();
  });
});
