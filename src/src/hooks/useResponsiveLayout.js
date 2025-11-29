import { useState, useEffect } from 'react';
import { Dimensions } from 'react-native';

const useResponsiveLayout = () => {
  const [screenData, setScreenData] = useState(Dimensions.get('window'));
  const [isTablet, setIsTablet] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const onChange = (result) => {
      setScreenData(result.window);
      const { width, height } = result.window;
      const aspectRatio = width / height;
      
      // Determine device type based on screen size and aspect ratio
      setIsTablet(width >= 768 && width < 1024);
      setIsDesktop(width >= 1024);
    };

    const subscription = Dimensions.addEventListener('change', onChange);
    
    // Initial check
    const { width } = screenData;
    setIsTablet(width >= 768 && width < 1024);
    setIsDesktop(width >= 1024);

    return () => subscription?.remove();
  }, []);

  return {
    ...screenData,
    isTablet,
    isDesktop,
    isMobile: !isTablet && !isDesktop,
    getColumns: () => {
      if (isDesktop) return 3;
      if (isTablet) return 2;
      return 1;
    },
    getMaxWidth: () => {
      if (isDesktop) return 1200;
      if (isTablet) return 900;
      return '100%';
    }
  };
};

export default useResponsiveLayout;