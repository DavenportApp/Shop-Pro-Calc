import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Image,
} from 'react-native';
import { threadCharts } from '../data/threadCharts';
import { FavoritesStorage } from '../utils/favoritesStorage';
import { PreferencesStorage } from '../utils/preferencesStorage';
import { useTheme } from '../contexts/ThemeContext';
// import ThreadGraphic from '../components/ThreadGraphic'; // Temporarily disabled for web
import ThreadDetailModal from '../components/ThreadDetailModal';

const ThreadChartsScreen = () => {
  const { theme } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [showGraphics, setShowGraphics] = useState(true);
  const [selectedThread, setSelectedThread] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [showCalculator, setShowCalculator] = useState(false);
  const [customMajorDiameter, setCustomMajorDiameter] = useState('');
  const [customTPI, setCustomTPI] = useState('');
  const [customPitch, setCustomPitch] = useState('');
  const [threadType, setThreadType] = useState('unified'); // 'unified' or 'metric'
  const [calculatedResults, setCalculatedResults] = useState(null);
  const [favorites, setFavorites] = useState({ drillSizes: [], threads: [] });
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [showCategorySelector, setShowCategorySelector] = useState(true);

  useEffect(() => {
    loadFavorites();
    loadPreferences();
  }, []);

  const loadPreferences = async () => {
    const prefs = await PreferencesStorage.getPreferences();
    // Don't auto-select a category on load, let user choose
    if (prefs.threadChartsCategory && selectedCategory === null) {
      // Only use saved preference if explicitly navigating back
    }
  };

  const loadFavorites = async () => {
    const favs = await FavoritesStorage.getFavorites();
    setFavorites(favs);
  };

  const handleCategoryChange = async (category) => {
    setSelectedCategory(category);
    setShowCategorySelector(false);
    await PreferencesStorage.updatePreference('threadChartsCategory', category);
  };

  const toggleFavorite = async (item, category) => {
    const isFav = favorites.threads.some(fav => fav.size === item.size && fav.category === category);
    if (isFav) {
      await FavoritesStorage.removeThreadFavorite(item, category);
    } else {
      await FavoritesStorage.addThreadFavorite(item, category);
    }
    await loadFavorites();
  };

  const isFavorite = (item, category) => {
    return favorites.threads.some(fav => fav.size === item.size && fav.category === category);
  };

  const calculateCustomThread = () => {
    // All inch-based threads (unified, npt, bsp, bsw, acme)
    if (threadType === 'unified' || threadType === 'npt' || threadType === 'bsp' || threadType === 'bsw' || threadType === 'acme') {
      const majorDia = parseFloat(customMajorDiameter);
      const tpi = parseFloat(customTPI);
      
      if (!majorDia || !tpi || majorDia <= 0 || tpi <= 0) {
        alert('Please enter valid values for Major Diameter and TPI');
        return;
      }

      // Thread depth (height of thread): H = 0.6495 / TPI
      const threadDepth = 0.6495 / tpi;
      
      // Minor Diameter: Major Diameter - (2 × 0.6134 / TPI)
      const minorDia = majorDia - (2 * 0.6134 / tpi);
      
      // Pitch Diameter: Major Diameter - (0.6495 / TPI)
      const pitchDia = majorDia - (0.6495 / tpi);
      
      // Formula: Tap Drill = Major Diameter - (0.75 / TPI)
      const tapDrill = majorDia - (0.75 / tpi);
      
      // Formula: Roll Tap Drill = Major Diameter - (0.2 / TPI)
      const rollTapDrill = majorDia - (0.2 / tpi);
      
      // Blank Diameter for Rolled Thread = Major Diameter - Thread Depth
      const blankDiaRolled = majorDia - threadDepth;

      setCalculatedResults({
        threadSize: `${customMajorDiameter}-${customTPI}`,
        majorDiameter: majorDia.toFixed(4),
        majorDiameterMM: (majorDia * 25.4).toFixed(2),
        pitchDiameter: pitchDia.toFixed(4),
        pitchDiameterMM: (pitchDia * 25.4).toFixed(2),
        minorDiameter: minorDia.toFixed(4),
        minorDiameterMM: (minorDia * 25.4).toFixed(2),
        threadDepth: threadDepth.toFixed(4),
        threadDepthMM: (threadDepth * 25.4).toFixed(3),
        tapDrill: tapDrill.toFixed(4),
        rollTapDrill: rollTapDrill.toFixed(4),
        tapDrillMM: (tapDrill * 25.4).toFixed(2),
        rollTapDrillMM: (rollTapDrill * 25.4).toFixed(2),
        blankDiaRolled: blankDiaRolled.toFixed(4),
        blankDiaRolledMM: (blankDiaRolled * 25.4).toFixed(2),
      });
    } else {
      // Metric threads
      const majorDia = parseFloat(customMajorDiameter);
      const pitch = parseFloat(customPitch);
      
      if (!majorDia || !pitch || majorDia <= 0 || pitch <= 0) {
        alert('Please enter valid values for Major Diameter and Pitch');
        return;
      }

      // Thread depth (height): H = 0.6134 × Pitch
      const threadDepth = 0.6134 * pitch;
      
      // Minor Diameter: Major Diameter - (2 × 0.6134 × Pitch)
      const minorDia = majorDia - (2 * 0.6134 * pitch);
      
      // Pitch Diameter: Major Diameter - (0.6495 × Pitch)
      const pitchDia = majorDia - (0.6495 * pitch);
      
      // Formula: Tap Drill = Major Diameter - Pitch
      const tapDrill = majorDia - pitch;
      
      // Formula: Roll Tap Drill = Major Diameter - (0.2 × Pitch)
      const rollTapDrill = majorDia - (0.2 * pitch);
      
      // Blank Diameter for Rolled Thread = Major Diameter - Thread Depth
      const blankDiaRolled = majorDia - threadDepth;

      setCalculatedResults({
        threadSize: `M${customMajorDiameter}x${customPitch}`,
        majorDiameter: majorDia.toFixed(2),
        majorDiameterInch: (majorDia / 25.4).toFixed(4),
        pitchDiameter: pitchDia.toFixed(2),
        pitchDiameterInch: (pitchDia / 25.4).toFixed(4),
        minorDiameter: minorDia.toFixed(2),
        minorDiameterInch: (minorDia / 25.4).toFixed(4),
        threadDepth: threadDepth.toFixed(3),
        threadDepthInch: (threadDepth / 25.4).toFixed(4),
        tapDrill: tapDrill.toFixed(2),
        rollTapDrill: rollTapDrill.toFixed(2),
        tapDrillInch: (tapDrill / 25.4).toFixed(4),
        rollTapDrillInch: (rollTapDrill / 25.4).toFixed(4),
        blankDiaRolled: blankDiaRolled.toFixed(2),
        blankDiaRolledInch: (blankDiaRolled / 25.4).toFixed(4),
      });
    }
  };

  const getDataByCategory = () => {
    if (!selectedCategory) return [];
    return threadCharts[selectedCategory] || [];
  };

  // Search across all categories if search query exists
  const getSearchResults = () => {
    if (!selectedCategory) return [];
    
    if (!searchQuery.trim()) {
      return getDataByCategory().map(item => ({ ...item, category: selectedCategory }));
    }

    const allResults = [];
    let searchLower = searchQuery.toLowerCase().trim();
    
    // Handle "10mm" or "10 mm" searches - extract the number for metric threads
    const mmMatch = searchLower.match(/^(\d+\.?\d*)\s*mm$/);
    const metricNumber = mmMatch ? mmMatch[1] : null;

    Object.keys(threadCharts).forEach(category => {
      const categoryData = threadCharts[category] || [];
      const matches = categoryData.filter(item => {
        // Standard search
        const standardMatch = 
          item.size.toLowerCase().includes(searchLower) ||
          (item.pitch && item.pitch.toLowerCase().includes(searchLower)) ||
          (item.tapDrill && item.tapDrill.toLowerCase().includes(searchLower)) ||
          (item.decimal && item.decimal.includes(searchQuery));
        
        // Special handling for metric threads with "mm" search
        // If user searches "10mm", also match "M10"
        const metricMatch = metricNumber && 
          (category === 'metric' || category === 'metric_fine') &&
          item.size.toLowerCase() === `m${metricNumber}`;
        
        return standardMatch || metricMatch;
      });
      
      matches.forEach(match => {
        allResults.push({ ...match, category });
      });
    });

    return allResults;
  };

  let filteredData = selectedCategory ? getSearchResults() : [];
  
  // Filter to show only favorites if toggle is on
  if (showFavoritesOnly) {
    filteredData = filteredData.filter(item => 
      isFavorite(item, item.category || selectedCategory)
    );
  }

  const renderThreadSize = ({ item }) => {
    // For metric threads, combine size and pitch (e.g., "M8 x 1.25")
    const displaySize = selectedCategory === 'metric' && item.pitch 
      ? `${item.size} x ${item.pitch}` 
      : item.size;
    
    return (
      <View style={styles.threadRow}>
        <Text style={styles.sizeText}>{displaySize}</Text>
        {item.pitch && selectedCategory !== 'metric' && <Text style={styles.pitchText}>{item.pitch}</Text>}
        <Text style={styles.tapDrillText}>{item.tapDrill}</Text>
        <Text style={styles.decimalText}>{item.decimal}"</Text>
      </View>
    );
  };

  const CategoryButton = ({ title, category, isSelected }) => (
    <TouchableOpacity
      style={[
        styles.categoryButton,
        { backgroundColor: theme.cardBackground, borderColor: theme.border },
        isSelected && { backgroundColor: theme.primary, borderColor: theme.primary }
      ]}
      onPress={() => handleCategoryChange(category)}
    >
      <Text style={[
        styles.categoryButtonText,
        { color: theme.textSecondary },
        isSelected && { color: theme.primaryText }
      ]}>
        {title}
      </Text>
    </TouchableOpacity>
  );

  // Calculate comprehensive thread specifications
  const calculateThreadSpecs = (item) => {
    // Edison Screw threads - same V-thread formula as metric
    if (selectedCategory === 'edison') {
      const majorDia = parseFloat(item.size.replace('E', ''));
      const pitch = parseFloat(item.pitch);
      
      if (!isNaN(majorDia) && !isNaN(pitch)) {
        const minorDia = majorDia - (2 * 0.6134 * pitch);
        const pitchDia = majorDia - (0.6495 * pitch);
        const idMinorDia = majorDia - (1.0825 * pitch);
        const blankDiaCut = majorDia + 0.01;
        const threadDepth = 0.6134 * pitch;
        const blankDiaRolled = majorDia - threadDepth;
        
        return {
          idMinorDia: `${idMinorDia.toFixed(2)}`,
          majorDia: `${majorDia.toFixed(2)}`,
          pitchDia: `${pitchDia.toFixed(2)}`,
          minorDia: `${minorDia.toFixed(2)}`,
          blankDiaCut: `${blankDiaCut.toFixed(2)}`,
          blankDiaRolled: `${blankDiaRolled.toFixed(2)}`,
          unit: 'mm'
        };
      }
    }
    
    // Trapezoidal Metric threads - 30° angle, simpler formula
    if (selectedCategory === 'trapezoidal') {
      const sizeMatch = item.size.match(/Tr(\d+)×(\d+)/);
      if (sizeMatch) {
        const majorDia = parseFloat(sizeMatch[1]);
        const pitch = parseFloat(sizeMatch[2]);
        
        // Thread depth for trapezoidal = 0.5 × pitch
        const threadDepth = 0.5 * pitch;
        const minorDia = majorDia - (2 * threadDepth);
        const pitchDia = majorDia - threadDepth;
        const idMinorDia = majorDia - pitch; // Simpler for trapezoidal
        const blankDiaCut = majorDia + 0.01;
        const blankDiaRolled = majorDia - threadDepth;
        
        return {
          idMinorDia: `${idMinorDia.toFixed(2)}`,
          majorDia: `${majorDia.toFixed(2)}`,
          pitchDia: `${pitchDia.toFixed(2)}`,
          minorDia: `${minorDia.toFixed(2)}`,
          blankDiaCut: `${blankDiaCut.toFixed(2)}`,
          blankDiaRolled: `${blankDiaRolled.toFixed(2)}`,
          unit: 'mm'
        };
      }
    }
    
    // Square threads - simple formula
    if (selectedCategory === 'square') {
      const sizeMatch = item.size.match(/Sq(\d+)×(\d+)/);
      if (sizeMatch) {
        const majorDia = parseFloat(sizeMatch[1]);
        const pitch = parseFloat(sizeMatch[2]);
        
        // Thread depth for square = 0.5 × pitch
        const threadDepth = 0.5 * pitch;
        const minorDia = majorDia - (2 * threadDepth);
        const pitchDia = majorDia - threadDepth;
        const idMinorDia = majorDia - pitch;
        const blankDiaCut = majorDia + 0.01;
        const blankDiaRolled = majorDia - threadDepth;
        
        return {
          idMinorDia: `${idMinorDia.toFixed(2)}`,
          majorDia: `${majorDia.toFixed(2)}`,
          pitchDia: `${pitchDia.toFixed(2)}`,
          minorDia: `${minorDia.toFixed(2)}`,
          blankDiaCut: `${blankDiaCut.toFixed(2)}`,
          blankDiaRolled: `${blankDiaRolled.toFixed(2)}`,
          unit: 'mm'
        };
      }
    }
    
    // Buttress threads - use table values (asymmetric profile)
    if (selectedCategory === 'buttress') {
      const majorDia = parseFloat(item.decimal);
      
      if (!isNaN(majorDia)) {
        // For buttress, use direct table values since formula varies by type
        const tapDrill = parseFloat(item.tapDrill);
        const minorDia = tapDrill; // Approximation
        const pitchDia = (majorDia + minorDia) / 2;
        const idMinorDia = tapDrill;
        const blankDiaCut = majorDia + 0.0005;
        const threadDepth = (majorDia - minorDia) / 2;
        const blankDiaRolled = majorDia - threadDepth;
        
        return {
          idMinorDia: `${idMinorDia.toFixed(4)}`,
          majorDia: `${majorDia.toFixed(4)}`,
          pitchDia: `${pitchDia.toFixed(4)}`,
          minorDia: `${minorDia.toFixed(4)}`,
          blankDiaCut: `${blankDiaCut.toFixed(4)}`,
          blankDiaRolled: `${blankDiaRolled.toFixed(4)}`,
          unit: '"'
        };
      }
    }
    
    // Stub ACME - modified ACME formula (0.3P height instead of 0.5P)
    if (selectedCategory === 'stub_acme') {
      const majorDia = parseFloat(item.decimal);
      const tpiMatch = item.size.match(/-(\d+\.?\d*)/);
      
      if (!isNaN(majorDia) && tpiMatch) {
        const tpi = parseFloat(tpiMatch[1]);
        // Stub ACME has 0.3P thread height
        const threadDepth = 0.3 / tpi;
        const minorDia = majorDia - (2 * threadDepth);
        const pitchDia = majorDia - threadDepth;
        const idMinorDia = majorDia - (0.6 / tpi);
        const blankDiaCut = majorDia + 0.0005;
        const blankDiaRolled = majorDia - threadDepth;
        
        return {
          idMinorDia: `${idMinorDia.toFixed(4)}`,
          majorDia: `${majorDia.toFixed(4)}`,
          pitchDia: `${pitchDia.toFixed(4)}`,
          minorDia: `${minorDia.toFixed(4)}`,
          blankDiaCut: `${blankDiaCut.toFixed(4)}`,
          blankDiaRolled: `${blankDiaRolled.toFixed(4)}`,
          unit: '"'
        };
      }
    }
    
    if (selectedCategory === 'metric' || selectedCategory === 'metric_fine' || selectedCategory === 'pg') {
      // Metric threads
      const majorDia = parseFloat(item.size.replace('M', '').replace('PG', ''));
      const pitch = parseFloat(item.pitch);
      
      if (!isNaN(majorDia) && !isNaN(pitch)) {
        // External Thread (OD) Diameters
        // Minor Diameter = Major - (2 × 0.6134 × Pitch)
        const minorDia = majorDia - (2 * 0.6134 * pitch);
        // Pitch Diameter = Major - (0.6495 × Pitch)
        const pitchDia = majorDia - (0.6495 * pitch);
        
        // Internal Thread (ID) Minor Diameter = Major - (1.0825 × Pitch) for metric threads
        // This represents the minor diameter at the root of the internal thread
        const idMinorDia = majorDia - (1.0825 * pitch);
        
        // Blank Diameter for Cut Threads = Major + 0.01mm (clearance)
        const blankDiaCut = majorDia + 0.01;
        // Blank Diameter for Rolled Threads = Major - Thread Depth
        // Thread Depth = 0.6134 × Pitch
        const threadDepth = 0.6134 * pitch;
        const blankDiaRolled = majorDia - threadDepth;
        
        return {
          idMinorDia: `${idMinorDia.toFixed(2)}`,
          majorDia: `${majorDia.toFixed(2)}`,
          pitchDia: `${pitchDia.toFixed(2)}`,
          minorDia: `${minorDia.toFixed(2)}`,
          blankDiaCut: `${blankDiaCut.toFixed(2)}`,
          blankDiaRolled: `${blankDiaRolled.toFixed(2)}`,
          unit: 'mm'
        };
      }
    } else {
      // Unified/Inch threads
      const majorDia = parseFloat(item.decimal);
      const tpiMatch = item.size.match(/-(\d+\.?\d*)/);
      
      if (!isNaN(majorDia) && tpiMatch) {
        const tpi = parseFloat(tpiMatch[1]);
        // External Thread (OD) Diameters
        // Minor Diameter = Major - (2 × 0.6134 / TPI)
        const minorDia = majorDia - (2 * 0.6134 / tpi);
        // Pitch Diameter = Major - (0.6495 / TPI)
        const pitchDia = majorDia - (0.6495 / tpi);
        
        // Internal Thread (ID) Minor Diameter = Major - (1.0825 / TPI) for unified threads
        // This represents the minor diameter at the root of the internal thread
        const idMinorDia = majorDia - (1.0825 / tpi);
        
        // Blank Diameter for Cut Threads = Major + 0.0005" (clearance)
        const blankDiaCut = majorDia + 0.0005;
        // Blank Diameter for Rolled Threads = Major - Thread Depth
        // Thread Depth = 0.6134 / TPI
        const threadDepth = 0.6134 / tpi;
        const blankDiaRolled = majorDia - threadDepth;
        
        return {
          idMinorDia: `${idMinorDia.toFixed(4)}`,
          majorDia: `${majorDia.toFixed(4)}`,
          pitchDia: `${pitchDia.toFixed(4)}`,
          minorDia: `${minorDia.toFixed(4)}`,
          blankDiaCut: `${blankDiaCut.toFixed(4)}`,
          blankDiaRolled: `${blankDiaRolled.toFixed(4)}`,
          unit: '"'
        };
      }
    }
    
    return {
      idMinorDia: '-',
      majorDia: '-',
      pitchDia: '-',
      minorDia: '-',
      blankDiaCut: '-',
      blankDiaRolled: '-',
      unit: ''
    };
  };

  const getHeaderColumns = () => {
    return (
      <View style={[styles.headerRow, { backgroundColor: theme.headerBackground }]}>
        <Text style={[styles.headerText, { width: 30, color: theme.text }]}>★</Text>
        <Text style={[styles.headerText, styles.fixedColumn, { color: theme.text }]}>Thread</Text>
        <Text style={[styles.headerText, styles.dataColumn, { color: theme.text }]}>Tap Cut</Text>
        <Text style={[styles.headerText, styles.dataColumn, { color: theme.text }]}>Roll Tap</Text>
        <Text style={[styles.headerText, styles.dataColumn, { color: theme.text }]}>ID Minor</Text>
        <Text style={[styles.headerText, styles.dataColumn, { color: theme.text }]}>OD Major</Text>
        <Text style={[styles.headerText, styles.dataColumn, { color: theme.text }]}>OD Pitch</Text>
        <Text style={[styles.headerText, styles.dataColumn, { color: theme.text }]}>OD Minor</Text>
        <Text style={[styles.headerText, styles.dataColumn, { color: theme.text }]}>Blk Cut</Text>
        <Text style={[styles.headerText, styles.dataColumn, { color: theme.text }]}>Blk Roll</Text>
      </View>
    );
  };

  const renderThreadRow = ({ item, index }) => {
    const handlePress = () => {
      setSelectedThread(item);
      setShowModal(true);
    };

    const specs = calculateThreadSpecs(item);
    
    // For metric threads, combine size and pitch (e.g., "M8 x 1.25")
    const itemCategory = item.category || selectedCategory;
    const displaySize = (itemCategory === 'metric' || itemCategory === 'metric_fine') && item.pitch 
      ? `${item.size} x ${item.pitch}` 
      : item.size;
    
    // Show category label when searching across all categories
    const showCategoryLabel = searchQuery.trim() && item.category && item.category !== selectedCategory;

    return (
      <TouchableOpacity onPress={handlePress}>
        <View style={[
          styles.threadRow,
          { backgroundColor: index % 2 === 0 ? theme.evenRow : theme.oddRow, borderBottomColor: theme.border }
        ]}>
          <TouchableOpacity 
            style={styles.favoriteButtonThread}
            onPress={(e) => {
              e.stopPropagation();
              toggleFavorite(item, itemCategory);
            }}
          >
            <Text style={[styles.favoriteIconThread, { color: theme.warning }]}>
              {isFavorite(item, itemCategory) ? '\u2605' : '\u2606'}
            </Text>
          </TouchableOpacity>
          <View style={styles.fixedColumn}>
            <Text style={[styles.sizeText, { color: theme.text }]} numberOfLines={1} ellipsizeMode="tail">{displaySize}</Text>
            {showCategoryLabel && <Text style={[styles.categoryLabel, { color: theme.primary, backgroundColor: theme.primary + '20' }]}>{item.category.toUpperCase()}</Text>}
          </View>
          <Text style={[styles.dataText, styles.dataColumn, { color: theme.textSecondary }]} numberOfLines={1}>{item.tapDrill}</Text>
          <Text style={[styles.dataText, styles.dataColumn, { color: theme.textSecondary }]} numberOfLines={1}>{item.rollDrill || '-'}</Text>
          <Text style={[styles.dataText, styles.dataColumn, { color: theme.textSecondary }]} numberOfLines={1}>{specs.idMinorDia}{specs.unit}</Text>
          <Text style={[styles.dataText, styles.dataColumn, { color: theme.textSecondary }]} numberOfLines={1}>{specs.majorDia}{specs.unit}</Text>
          <Text style={[styles.dataText, styles.dataColumn, styles.highlightText, { color: theme.primary }]} numberOfLines={1}>{specs.pitchDia}{specs.unit}</Text>
          <Text style={[styles.dataText, styles.dataColumn, { color: theme.textSecondary }]} numberOfLines={1}>{specs.minorDia}{specs.unit}</Text>
          <Text style={[styles.dataText, styles.dataColumn, styles.blankText]} numberOfLines={1}>{specs.blankDiaCut}{specs.unit}</Text>
          <Text style={[styles.dataText, styles.dataColumn, styles.blankText]} numberOfLines={1}>{specs.blankDiaRolled}{specs.unit}</Text>
        </View>
      </TouchableOpacity>
    );
  };

  // Thread type categories with full names and descriptions
  const threadCategories = [
    { key: 'unc', title: 'UNC - Unified Coarse', description: 'Standard American coarse threads', image: require('../../assets/thread-images/un-thread@260w.jpg') },
    { key: 'unf', title: 'UNF - Unified Fine', description: 'Standard American fine threads', image: require('../../assets/thread-images/un-thread@260w.jpg') },
    { key: 'metric', title: 'Metric ISO', description: 'Standard metric coarse threads', image: require('../../assets/thread-images/un-thread@260w.jpg') },
    { key: 'metric_fine', title: 'Metric Fine', description: 'Standard metric fine threads', image: require('../../assets/thread-images/un-thread@260w.jpg') },
    { key: 'npt', title: 'NPT - Pipe Taper', description: 'National Pipe Taper (tapered)', image: require('../../assets/thread-images/pipe-thread-1@260w.jpg') },
    { key: 'nptf', title: 'NPTF - Pipe Taper Fuel', description: 'Dryseal pipe threads', image: require('../../assets/thread-images/pipe-thread-2@260w.jpg') },
    { key: 'bsp', title: 'BSP - British Pipe', description: 'British Standard Pipe parallel', image: require('../../assets/thread-images/bspp@279w.jpg') },
    { key: 'bspt', title: 'BSPT - British Pipe Taper', description: 'British Standard Pipe tapered', image: require('../../assets/thread-images/pipe-thread-1@260w.jpg') },
    { key: 'bsw', title: 'BSW - Whitworth', description: 'British Standard Whitworth', image: require('../../assets/thread-images/un-thread@260w.jpg') },
    { key: 'bsf', title: 'BSF - British Fine', description: 'British Standard Fine threads', image: require('../../assets/thread-images/un-thread@260w.jpg') },
    { key: 'pg', title: 'PG - Panzergewinde', description: 'German conduit threads', image: require('../../assets/thread-images/un-thread@260w.jpg') },
    { key: 'acme', title: 'ACME - Power Thread', description: 'Trapezoidal power transmission', image: require('../../assets/thread-images/trapezoidal-thread@260w.jpg') },
    { key: 'edison', title: 'Edison Screw (E)', description: 'Light bulb and lamp threads', image: require('../../assets/thread-images/edison-thread@260w.jpg') },
    { key: 'trapezoidal', title: 'Trapezoidal Metric (Tr)', description: 'ISO metric power threads', image: require('../../assets/thread-images/trapezoidal-thread@260w.jpg') },
    { key: 'buttress', title: 'Buttress Thread', description: 'One-direction heavy loads', image: require('../../assets/thread-images/buttress-thread@260w.jpg') },
    { key: 'square', title: 'Square Thread (Sq)', description: 'High-efficiency leadscrews', image: require('../../assets/thread-images/cycle-thread@260w.jpg') },
    { key: 'stub_acme', title: 'Stub ACME', description: 'Shortened ACME variant', image: require('../../assets/thread-images/trapezoidal-thread@260w.jpg') },
  ];

  const renderCategorySelector = () => (
    <ScrollView 
      style={[styles.container, { backgroundColor: theme.background }]}
      decelerationRate="fast"
      scrollEventThrottle={16}
      nestedScrollEnabled={true}
    >
      <View style={styles.selectorHeader}>
        <Text style={[styles.selectorTitle, { color: theme.text }]}>Select Thread Type</Text>
        <Text style={[styles.selectorSubtitle, { color: theme.textSecondary }]}>
          Choose from {threadCategories.length} thread standards
        </Text>
      </View>
      
      <View style={styles.categoryGrid}>
        {threadCategories.map((cat) => (
          <TouchableOpacity
            key={cat.key}
            style={[styles.categoryCard, { backgroundColor: theme.cardBackground, borderColor: theme.border }]}
            onPress={() => handleCategoryChange(cat.key)}
          >
            <Image source={cat.image} style={styles.categoryImage} resizeMode="contain" />
            <Text style={[styles.categoryTitle, { color: theme.text }]}>{cat.title}</Text>
            <Text style={[styles.categoryDescription, { color: theme.textSecondary }]}>{cat.description}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );

  if (showCategorySelector) {
    return renderCategorySelector();
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.searchContainer}>
        <TouchableOpacity 
          style={[styles.backButton, { backgroundColor: theme.cardBackground, borderColor: theme.border }]}
          onPress={() => setShowCategorySelector(true)}
        >
          <Text style={[styles.backButtonText, { color: theme.primary }]}>← Back</Text>
        </TouchableOpacity>
        <TextInput
          style={[styles.searchInput, { backgroundColor: theme.inputBackground, borderColor: theme.border, color: theme.text }]}
          placeholder="Search thread sizes..."
          placeholderTextColor={theme.textSecondary}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      <View style={[styles.categoryBadge, { backgroundColor: theme.primary }]}>
        <Text style={[styles.categoryBadgeText, { color: theme.primaryText }]}>
          {threadCategories.find(c => c.key === selectedCategory)?.title || selectedCategory?.toUpperCase()}
        </Text>
      </View>

      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false} 
        style={styles.categoriesScroll}
        decelerationRate="fast"
        scrollEventThrottle={16}
        nestedScrollEnabled={true}
      >
        <View style={styles.categoriesContainer}>
          <TouchableOpacity
            style={[
              styles.favoritesToggleThread,
              { backgroundColor: theme.cardBackground, borderColor: theme.border },
              showFavoritesOnly && { backgroundColor: '#FFD700', borderColor: '#FFD700' }
            ]}
            onPress={() => setShowFavoritesOnly(!showFavoritesOnly)}
          >
            <Text style={[
              styles.favoritesToggleTextThread,
              { color: theme.textSecondary },
              showFavoritesOnly && { color: '#333' }
            ]}>
              ★ {showFavoritesOnly ? 'Show All' : 'Favorites'} ({favorites.threads.length})
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Graphics temporarily disabled for web compatibility
      {showGraphics && (
        <View style={styles.graphicsContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.graphicsScroll}>
            <ThreadGraphic 
              threadType="metric" 
              size="M10" 
              pitch="1.5" 
              width={180} 
              height={80} 
            />
            <ThreadGraphic 
              threadType="unc" 
              size="1/4-20" 
              width={180} 
              height={80} 
            />
            <ThreadGraphic 
              threadType="unf" 
              size="1/4-28" 
              width={180} 
              height={80} 
            />
          </ScrollView>
          <Text style={styles.graphicsLabel}>Thread Profile Comparison</Text>
        </View>
      )}
      */}

      <View style={styles.contentWrapper}>
        {/* Thread Chart Table */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={true}
          decelerationRate="fast"
          scrollEventThrottle={16}
          nestedScrollEnabled={true}
        >
          <View style={styles.tableSection}>
            {getHeaderColumns()}
            <FlatList
              data={filteredData}
              renderItem={renderThreadRow}
              keyExtractor={(item, index) => `${selectedCategory}-${index}`}
              style={styles.list}
              showsVerticalScrollIndicator={false}
              decelerationRate="fast"
              scrollEventThrottle={16}
              nestedScrollEnabled={true}
            />
          </View>
        </ScrollView>
      </View>
      
      <ThreadDetailModal
        thread={selectedThread}
        threadType={selectedCategory}
        visible={showModal}
        onClose={() => setShowModal(false)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  searchContainer: {
    padding: 16,
  },
  searchInput: {
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    borderWidth: 1,
  },
  categoriesScroll: {
    marginBottom: 16,
    paddingHorizontal: 16,
    maxHeight: 50,
  },
  categoriesContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 4,
  },
  headerScrollView: {
    maxHeight: 40,
  },
  controlsContainer: {
    paddingHorizontal: 16,
    marginBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  graphicsButton: {
    backgroundColor: 'white',
    padding: 8,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#e1e5e9',
    marginLeft: 8,
  },
  graphicsButtonActive: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  graphicsButtonText: {
    fontSize: 12,
    color: '#666',
    fontWeight: '500',
  },
  graphicsButtonTextActive: {
    color: 'white',
  },
  graphicsContainer: {
    backgroundColor: 'white',
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 8,
    padding: 12,
    borderWidth: 1,
    borderColor: '#e1e5e9',
  },
  graphicsScroll: {
    flexDirection: 'row',
  },
  graphicsLabel: {
    textAlign: 'center',
    fontSize: 12,
    color: '#666',
    marginTop: 8,
    fontWeight: '500',
  },
  categoryButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginRight: 8,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    minWidth: 70,
  },
  selectedCategoryButton: {
  },
  categoryButtonText: {
    fontSize: 13,
    fontWeight: '600',
  },
  selectedCategoryButtonText: {
  },
  headerRow: {
    flexDirection: 'row',
    paddingVertical: 3,
    minWidth: 660,
  },
  headerText: {
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
    lineHeight: 16,
  },
  list: {
    flex: 1,
  },
  contentWrapper: {
    flexDirection: 'row',
    flex: 1,
    paddingHorizontal: 8,
  },
  tableSection: {
    flex: 1.2,
    marginRight: 12,
  },
  profileSection: {
    flex: 1,
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 14,
    borderWidth: 1,
    borderColor: '#e1e5e9',
    maxHeight: 650,
  },
  profileSectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#495057',
    marginBottom: 12,
    textAlign: 'center',
  },
  profileGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  profileGridCard: {
    width: '31%',
    marginBottom: 14,
    backgroundColor: '#f8f9fa',
    borderRadius: 6,
    padding: 10,
    borderWidth: 1,
    borderColor: '#e1e5e9',
    alignItems: 'center',
  },
  profileGridImage: {
    width: '100%',
    height: 95,
    marginBottom: 6,
  },
  profileGridName: {
    fontSize: 12,
    fontWeight: '600',
    color: '#333',
    marginBottom: 3,
    textAlign: 'center',
  },
  profileGridAngle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  threadRowContainer: {
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#e1e5e9',
  },
  threadRow: {
    flexDirection: 'row',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e1e5e9',
    minWidth: 660,
  },
  evenRow: {
    backgroundColor: 'white',
  },
  oddRow: {
    backgroundColor: '#D1E7FF',
  },
  fixedColumn: {
    width: 85,
    paddingHorizontal: 3,
    justifyContent: 'center',
  },
  dataColumn: {
    width: 60,
    paddingHorizontal: 1,
    justifyContent: 'center',
  },
  sizeText: {
    fontSize: 12,
    textAlign: 'center',
    fontWeight: '600',
    numberOfLines: 1,
  },
  categoryLabel: {
    fontSize: 10,
    textAlign: 'center',
    color: '#007AFF',
    fontWeight: '600',
    marginTop: 2,
  },
  favoriteButtonThread: {
    width: 30,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 4,
  },
  favoriteIconThread: {
    fontSize: 18,
  },
  favoritesToggleThread: {
    backgroundColor: 'white',
    paddingVertical: 10,
    paddingHorizontal: 16,
    marginLeft: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e1e5e9',
  },
  favoritesToggleThreadActive: {
    backgroundColor: '#FFD700',
    borderColor: '#FFD700',
  },
  favoritesToggleTextThread: {
    fontSize: 13,
    fontWeight: '600',
    color: '#666',
  },
  favoritesToggleTextThreadActive: {
    color: '#333',
  },
  dataText: {
    fontSize: 11,
    textAlign: 'center',
    color: '#495057',
  },
  highlightText: {
    color: '#1971c2',
    fontWeight: '600',
  },
  blankText: {
    color: '#28a745',
    fontWeight: '500',
  },
  pitchText: {
    fontSize: 14,
    textAlign: 'center',
    color: '#666',
  },
  tapDrillText: {
    fontSize: 14,
    textAlign: 'center',
    color: '#666',
  },
  pitchDiameterText: {
    fontSize: 14,
    textAlign: 'center',
    color: '#1971c2',
    fontWeight: '500',
  },
  decimalText: {
    fontSize: 14,
    textAlign: 'center',
    color: '#666',
  },
  mmText: {
    fontSize: 14,
    textAlign: 'center',
    color: '#666',
  },
  calculatorContainer: {
    marginHorizontal: 16,
    marginBottom: 16,
    backgroundColor: 'white',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e1e5e9',
    overflow: 'hidden',
  },
  calculatorToggle: {
    padding: 12,
    backgroundColor: '#f8f9fa',
    borderBottomWidth: 1,
    borderBottomColor: '#e1e5e9',
  },
  calculatorToggleText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#007AFF',
  },
  calculatorForm: {
    padding: 16,
    maxHeight: 500,
  },
  threadTypeSelector: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 16,
    gap: 6,
  },
  typeButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: '#f0f4f8',
    borderRadius: 6,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e1e5e9',
    minWidth: 80,
  },
  typeButtonActive: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  typeButtonText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#666',
  },
  typeButtonTextActive: {
    color: 'white',
  },
  columnsContainer: {
    flexDirection: 'row',
    gap: 16,
  },
  inputColumn: {
    flex: 0.6,
    minWidth: 120,
  },
  resultsColumn: {
    flex: 1.4,
    minWidth: 240,
  },
  columnTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#495057',
    marginBottom: 12,
    paddingBottom: 8,
    borderBottomWidth: 2,
    borderBottomColor: '#007AFF',
  },
  inputGroup: {
    marginBottom: 12,
  },
  inputLabel: {
    fontSize: 11,
    fontWeight: '500',
    color: '#495057',
    marginBottom: 4,
  },
  calculatorInput: {
    backgroundColor: 'white',
    borderRadius: 6,
    padding: 8,
    fontSize: 13,
    borderWidth: 1,
    borderColor: '#e1e5e9',
  },
  calculateButton: {
    backgroundColor: '#28a745',
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  calculateButtonText: {
    color: 'white',
    fontSize: 13,
    fontWeight: '600',
  },
  resultsContainer: {
    backgroundColor: '#e7f5ff',
    borderRadius: 8,
    padding: 12,
    borderWidth: 1,
    borderColor: '#339af0',
  },
  noResultsContainer: {
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    padding: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#e1e5e9',
    borderStyle: 'dashed',
  },
  noResultsText: {
    fontSize: 14,
    color: '#868e96',
    fontStyle: 'italic',
  },
  resultsSectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1864ab',
    marginTop: 8,
    marginBottom: 6,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  resultRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
    alignItems: 'flex-start',
  },
  resultLabel: {
    fontSize: 12,
    fontWeight: '500',
    color: '#495057',
    flex: 1,
  },
  resultValue: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1971c2',
    flex: 1.5,
    textAlign: 'right',
  },
  selectorHeader: {
    padding: 20,
    marginBottom: 16,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#e1e5e9',
  },
  selectorTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#212529',
    marginBottom: 4,
  },
  selectorSubtitle: {
    fontSize: 14,
    textAlign: 'center',
    color: '#6c757d',
    marginTop: 4,
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 16,
    justifyContent: 'space-between',
  },
  categoryCard: {
    width: '48%',
    backgroundColor: 'white',
    padding: 20,
    marginBottom: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e1e5e9',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  categoryImage: {
    width: 80,
    height: 80,
    marginBottom: 12,
  },
  categoryIcon: {
    fontSize: 40,
    marginBottom: 8,
  },
  categoryTitle: {
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
    color: '#212529',
    marginBottom: 4,
  },
  categoryDescription: {
    fontSize: 12,
    textAlign: 'center',
    color: '#6c757d',
    opacity: 0.8,
    lineHeight: 16,
  },
  backButton: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#007AFF',
    marginRight: 12,
    backgroundColor: 'white',
  },
  backButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#007AFF',
  },
  categoryBadge: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginHorizontal: 16,
    marginBottom: 8,
    borderRadius: 8,
    backgroundColor: '#e7f5ff',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#339af0',
  },
  categoryBadgeText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1971c2',
  },
});

export default ThreadChartsScreen;