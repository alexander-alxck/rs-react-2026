import { useState } from 'react';
import { ThemeContext, type ThemeType } from '../theme-context';

export function ThemeProvider({ children }: { children: React.ReactElement }) {
  const [theme, setTheme] = useState<ThemeType>('dark');

  return <ThemeContext.Provider value={{ theme, setTheme }}>{children}</ThemeContext.Provider>;
}
