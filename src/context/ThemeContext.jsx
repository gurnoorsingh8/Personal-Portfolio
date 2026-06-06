import { createContext, useContext, useState } from 'react';

// 1. Create the context — this is the "radio station"
const ThemeContext = createContext();

// 2. Create the provider — this is what "broadcasts" the value
export function ThemeProvider({ children }) {
  const [isDark, setIsDark] = useState(false);

  const toggleTheme = () => setIsDark((prev) => !prev);

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// 3. Create a custom hook — clean way to consume the context
export function useTheme() {
  return useContext(ThemeContext);
}