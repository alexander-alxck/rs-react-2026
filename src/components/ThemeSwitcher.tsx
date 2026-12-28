import type { ThemeType } from '../theme-context';
import { useTheme } from '../useTheme';

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();

  return (
    <label>
      Тема
      <select value={theme} onChange={(e) => setTheme(e.target.value as ThemeType)}>
        <option value="system">System</option>
        <option value="light">Light</option>
        <option value="dark">Dark</option>
      </select>
    </label>
  );
}
