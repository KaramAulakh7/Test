
import React, { createContext, useContext, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import type { StoreModel } from '../redux/slices/store';
import { useGetBrandQuery } from '../services/BrandSettingService';

type ThemeColor = {
  hue: number;
  saturation: number;
  lightness: number;
};

interface ThemeContextType {
  primaryColor: ThemeColor;
  setPrimaryColor: (color: ThemeColor) => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  applyTheme: (themeName: string) => void;
}

const defaultPrimaryColor: ThemeColor = {
  hue: 210, // Blue
  saturation: 100,
  lightness: 50,
};

// Predefined themes
const themes = {
  default: {
    primaryColor: { hue: 210, saturation: 100, lightness: 50 } // Blue
  },
  green: {
    primaryColor: { hue: 142, saturation: 76, lightness: 40 } // Green
  },
  purple: {
    primaryColor: { hue: 270, saturation: 80, lightness: 50 } // Purple
  },
  orange: {
    primaryColor: { hue: 24, saturation: 100, lightness: 50 } // Orange
  },
  teal: {
    primaryColor: { hue: 180, saturation: 100, lightness: 35 } // Teal
  }
};

const ThemeContext = createContext<ThemeContextType>({
  primaryColor: defaultPrimaryColor,
  setPrimaryColor: () => { },
  isDarkMode: false,
  toggleDarkMode: () => { },
  applyTheme: () => { },
});

export const useTheme = () => useContext(ThemeContext);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // const { brandingData } = useBranding();
  // const user = LocalStorage.getFromLocalStorage("user");
  const user = useSelector((state: StoreModel) => state.auth.user);
  const coachConfigId = user?.coachConfig?._id || user?.coachConfig
  const { data, isLoading, refetch } = useGetBrandQuery(coachConfigId, {
    skip: !coachConfigId,
  });

  useEffect(() => {
    if (coachConfigId) {
      refetch();
    }
  }, [coachConfigId])
  const brandingData = data?.data;
  console.log(brandingData, ":>brandingData98uhnj")

  const [primaryColor, setPrimaryColor] = useState<ThemeColor>(defaultPrimaryColor);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);
  useEffect(() => {
    if (brandingData) {
      setPrimaryColor(brandingData?.customTheme)
      setIsDarkMode(brandingData?.isDarkModeOn)
    }
  }, [brandingData]);
  // Apply the theme to CSS variables
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--brand-hue', primaryColor.hue.toString());
    root.style.setProperty('--brand-saturation', `${primaryColor.saturation}%`);
    root.style.setProperty('--brand-lightness', `${primaryColor.lightness}%`);
  }, [primaryColor]);

  // Toggle dark mode
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Apply predefined theme
  const applyTheme = (themeName: string) => {
    if (themeName in themes) {
      setPrimaryColor(themes[themeName as keyof typeof themes].primaryColor);
    }
  };

  const toggleDarkMode = () => {
    setIsDarkMode(prev => !prev);
  };

  return (
    <ThemeContext.Provider
      value={{
        primaryColor,
        setPrimaryColor,
        isDarkMode,
        toggleDarkMode,
        applyTheme
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export default ThemeProvider;
