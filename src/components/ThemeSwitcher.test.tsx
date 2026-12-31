import { render, screen } from '@testing-library/react';
import { ThemeSwitcher } from './ThemeSwitcher';
import { ThemeProvider } from './ThemeProvider';
import userEvent from '@testing-library/user-event';

beforeEach(() => {
  render(
    <ThemeProvider>
      <ThemeSwitcher />
    </ThemeProvider>,
  );
});

describe('ThemeSwitcher', () => {
  it('initial theme should be dark', () => {
    expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
  });

  it('light theme after select it', async () => {
    const user = userEvent.setup();
    const select = screen.getByRole('combobox', { name: /тема/iu });
    await user.selectOptions(select, 'light');

    expect(document.documentElement).toHaveAttribute('data-theme', 'light');
  });
});
