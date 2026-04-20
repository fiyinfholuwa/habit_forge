// // src/context/ThemeContext.jsx
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { createContext, useContext, useEffect, useState } from 'react';
// import { colors } from '../constants/colors';

// const ThemeContext = createContext();

// export const useTheme = () => {
//   const context = useContext(ThemeContext);
//   if (!context) {
//     throw new Error('useTheme must be used within ThemeProvider');
//   }
//   return context;
// };

// export const ThemeProvider = ({ children }) => {
//   const [isDarkMode, setIsDarkMode] = useState(false);
//   const [isLoading, setIsLoading] = useState(true);

//   useEffect(() => {
//     loadTheme();
//   }, []);

//   const loadTheme = async () => {
//     try {
//       const savedTheme = await AsyncStorage.getItem('@theme_mode');
//       if (savedTheme !== null) {
//         setIsDarkMode(savedTheme === 'dark');
//       }
//     } catch (error) {
//       console.error('Failed to load theme:', error);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const toggleTheme = async () => {
//     const newMode = !isDarkMode;
//     setIsDarkMode(newMode);
//     await AsyncStorage.setItem('@theme_mode', newMode ? 'dark' : 'light');
//   };

//   const theme = {
//     isDarkMode,
//     colors: isDarkMode ? colors.dark : colors.light,
//     toggleTheme,
//     isLoading,
//   };

//   return (
//     <ThemeContext.Provider value={theme}>
//       {children}
//     </ThemeContext.Provider>
//   );
// };

// src/context/ThemeContext.jsx
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useState } from 'react';
import { colors } from '../constants/colors';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within ThemeProvider');
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadTheme();
  }, []);

  const loadTheme = async () => {
    try {
      const savedTheme = await AsyncStorage.getItem('@theme_mode');
      if (savedTheme !== null) setIsDarkMode(savedTheme === 'dark');
    } catch (error) {
      console.error('Failed to load theme:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleTheme = async () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    await AsyncStorage.setItem('@theme_mode', newMode ? 'dark' : 'light');
  };

  return (
    <ThemeContext.Provider
      value={{
        isDarkMode,
        colors: isDarkMode ? colors.dark : colors.light,
        toggleTheme,
        isLoading,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};