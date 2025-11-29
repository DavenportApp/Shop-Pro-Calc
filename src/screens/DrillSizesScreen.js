import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Platform,
} from 'react-native';
import { drillSizes, fractionalDrillSizes, metricDrillSizes } from '../data/drillSizes';
import { FavoritesStorage } from '../utils/favoritesStorage';
import { PreferencesStorage } from '../utils/preferencesStorage';
import { useTheme } from '../contexts/ThemeContext';

// Separate letter and number drill sizes
const letterDrillSizes = drillSizes.filter(item => /^[A-Z]$/.test(item.size));
const numberDrillSizes = drillSizes.filter(item => /^#/.test(item.size));
// import DrillBitGraphic from '../components/DrillBitGraphic'; // Temporarily disabled for web
import WebHeader from '../components/WebHeader';

const DrillSizesScreen = () => {
  const { theme } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showGraphics, setShowGraphics] = useState(false);
  const [searchUnit, setSearchUnit] = useState('inch'); // 'inch' or 'mm'
  const [favorites, setFavorites] = useState({ drillSizes: [], threads: [] });
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);

  useEffect(() => {
    loadFavorites();
    loadPreferences();
  }, []);

  const loadPreferences = async () => {
    const prefs = await PreferencesStorage.getPreferences();
    setSelectedCategory(prefs.drillSizesCategory || 'all');
    setSearchUnit(prefs.drillSizesSearchUnit || 'inch');
  };

  const loadFavorites = async () => {
    const favs = await FavoritesStorage.getFavorites();
    setFavorites(favs);
  };

  const handleCategoryChange = async (category) => {
    setSelectedCategory(category);
    await PreferencesStorage.updatePreference('drillSizesCategory', category);
  };

  const handleSearchUnitChange = async (unit) => {
    setSearchUnit(unit);
    await PreferencesStorage.updatePreference('drillSizesSearchUnit', unit);
  };

  const toggleFavorite = async (item) => {
    const isFav = favorites.drillSizes.some(fav => fav.size === item.size);
    if (isFav) {
      await FavoritesStorage.removeDrillSizeFavorite(item);
    } else {
      await FavoritesStorage.addDrillSizeFavorite(item);
    }
    await loadFavorites();
  };

  const isFavorite = (item) => {
    return favorites.drillSizes.some(fav => fav.size === item.size);
  };

  const getDataByCategory = () => {
    switch (selectedCategory) {
      case 'number':
        return numberDrillSizes.map(item => ({ ...item, category: 'Number' }));
      case 'letter':
        return letterDrillSizes.map(item => ({ ...item, category: 'Letter' }));
      case 'fractional':
        return fractionalDrillSizes.map(item => ({ ...item, category: 'Fractional' }));
      case 'metric':
        return metricDrillSizes.map(item => ({ ...item, category: 'Metric' }));
      case 'all':
        return [
          ...numberDrillSizes.map(item => ({ ...item, category: 'Number' })),
          ...letterDrillSizes.map(item => ({ ...item, category: 'Letter' })),
          ...fractionalDrillSizes.map(item => ({ ...item, category: 'Fractional' })),
          ...metricDrillSizes.map(item => ({ ...item, category: 'Metric' })),
        ];
      default:
        return numberDrillSizes.map(item => ({ ...item, category: 'Number' }));
    }
  };

  const searchAllCategories = (query) => {
    if (!query || query.trim() === '') {
      return getDataByCategory();
    }

    // Try to parse as a number for tolerance search
    const numQuery = parseFloat(query);
    const toleranceInch = 0.005;
    const toleranceMM = 0.15; // Larger tolerance for mm since metric drills go in 0.1mm increments
    
    // Get all drill sizes from all categories
    const allData = [
      ...numberDrillSizes.map(item => ({ ...item, category: 'Number' })),
      ...letterDrillSizes.map(item => ({ ...item, category: 'Letter' })),
      ...fractionalDrillSizes.map(item => ({ ...item, category: 'Fractional' })),
      ...metricDrillSizes.map(item => ({ ...item, category: 'Metric' })),
    ];

    // If numeric search, use tolerance and search all categories
    if (!isNaN(numQuery)) {
      const searchInInches = searchUnit === 'inch';
      
      return allData.filter(item => {
        const decimalValue = parseFloat(item.decimal);
        const mmValue = parseFloat(item.mm);
        
        if (searchInInches) {
          // Search decimal inch values - show all drill types within tolerance
          if (!isNaN(decimalValue) && Math.abs(decimalValue - numQuery) <= toleranceInch) {
            return true;
          }
        } else {
          // Search mm values - show all drill types within tolerance
          if (!isNaN(mmValue) && Math.abs(mmValue - numQuery) <= toleranceMM) {
            return true;
          }
        }
        
        return false;
      }).sort((a, b) => {
        // Sort by closest match
        const aDist = searchInInches 
          ? Math.abs(parseFloat(a.decimal) - numQuery)
          : Math.abs(parseFloat(a.mm) - numQuery);
        const bDist = searchInInches
          ? Math.abs(parseFloat(b.decimal) - numQuery)
          : Math.abs(parseFloat(b.mm) - numQuery);
        return aDist - bDist;
      });
    }

    // Text search
    return allData.filter(item =>
      item.size.toLowerCase().includes(query.toLowerCase()) ||
      item.decimal.includes(query) ||
      item.mm.includes(query)
    );
  };

  let filteredData = searchQuery ? searchAllCategories(searchQuery) : getDataByCategory();
  
  // Filter to show only favorites if toggle is on
  if (showFavoritesOnly) {
    const favSizes = favorites.drillSizes.map(f => f.size);
    filteredData = filteredData.filter(item => favSizes.includes(item.size));
  }

  const renderDrillSize = ({ item, index }) => (
    <View style={[
      styles.drillSizeRow,
      { backgroundColor: index % 2 === 0 ? theme.evenRow : theme.oddRow, borderBottomColor: theme.border }
    ]}>
      <TouchableOpacity 
        style={styles.favoriteButton}
        onPress={() => toggleFavorite(item)}
      >
        <Text style={[styles.favoriteIcon, { color: theme.warning }]}>{isFavorite(item) ? '★' : '☆'}</Text>
      </TouchableOpacity>
      {searchQuery && (
        <Text style={[styles.categoryBadge, { color: theme.primary, backgroundColor: theme.primary + '20' }]}>{item.category}</Text>
      )}
      <Text style={[styles.sizeText, { color: theme.text }]}>{item.size}</Text>
      <Text style={[styles.decimalText, { color: theme.textSecondary }]}>{item.decimal}"</Text>
      <Text style={[styles.mmText, { color: theme.textSecondary }]}>{item.mm}mm</Text>
    </View>
  );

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

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <WebHeader 
        title="Drill Size Chart" 
        subtitle="Number, Fractional & Metric Drill Sizes"
      />
      <View style={styles.searchContainer}>
        <Text style={[styles.searchHeader, { color: theme.textSecondary }]}>Find drills within ±0.005" (±0.15mm)</Text>
        <View style={styles.searchInputContainer}>
          <TextInput
            style={[styles.searchInput, { backgroundColor: theme.cardBackground, borderColor: theme.border, color: theme.text }]}
            placeholder={searchUnit === 'inch' ? "Search diameter (inches)..." : "Search diameter (mm)..."}
            placeholderTextColor={theme.textSecondary}
            value={searchQuery}
            onChangeText={setSearchQuery}
            keyboardType="numeric"
          />
          <TouchableOpacity 
            style={[styles.clearButton, { backgroundColor: theme.primary, borderColor: theme.primary }]}
            onPress={() => setSearchQuery('')}
          >
            <Text style={[styles.clearButtonText, { color: theme.primaryText }]}>Clear</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.unitToggleContainer}>
          <TouchableOpacity
            style={[
              styles.unitToggle,
              { backgroundColor: theme.cardBackground, borderColor: theme.border },
              searchUnit === 'inch' && { backgroundColor: theme.primary, borderColor: theme.primary }
            ]}
            onPress={() => handleSearchUnitChange('inch')}
          >
            <Text style={[
              styles.unitToggleText,
              { color: theme.textSecondary },
              searchUnit === 'inch' && { color: theme.primaryText }
            ]}>Inch</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.unitToggle,
              { backgroundColor: theme.cardBackground, borderColor: theme.border },
              searchUnit === 'mm' && { backgroundColor: theme.primary, borderColor: theme.primary }
            ]}
            onPress={() => handleSearchUnitChange('mm')}
          >
            <Text style={[
              styles.unitToggleText,
              { color: theme.textSecondary },
              searchUnit === 'mm' && { color: theme.primaryText }
            ]}>mm</Text>
          </TouchableOpacity>
        </View>
      </View>
      <View style={styles.controlsContainer}>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.categoriesScrollView}
          contentContainerStyle={styles.categoriesContainer}
        >
          <CategoryButton
            title="All"
            category="all"
            isSelected={selectedCategory === 'all'}
          />
          <CategoryButton
            title="Number"
            category="number"
            isSelected={selectedCategory === 'number'}
          />
          <CategoryButton
            title="Fractional"
            category="fractional"
            isSelected={selectedCategory === 'fractional'}
          />
          <CategoryButton
            title="Letter"
            category="letter"
            isSelected={selectedCategory === 'letter'}
          />
          <CategoryButton
            title="Metric"
            category="metric"
            isSelected={selectedCategory === 'metric'}
          />
        </ScrollView>
        <TouchableOpacity
          style={[
            styles.favoritesToggle,
            { backgroundColor: theme.cardBackground, borderColor: theme.border },
            showFavoritesOnly && { backgroundColor: '#FFD700', borderColor: '#FFD700' }
          ]}
          onPress={() => setShowFavoritesOnly(!showFavoritesOnly)}
        >
          <Text style={[
            styles.favoritesToggleText,
            { color: theme.textSecondary },
            showFavoritesOnly && { color: '#333' }
          ]}>
            ★ {showFavoritesOnly ? 'Show All' : 'Favorites'} ({favorites.drillSizes.length})
          </Text>
        </TouchableOpacity>
      </View>

      {/* Graphics temporarily disabled for web compatibility
      {showGraphics && (
        <View style={styles.graphicsContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.graphicsScroll}>
            <DrillBitGraphic 
              drillType="standard" 
              size="#10" 
              width={140} 
              height={60} 
            />
            <DrillBitGraphic 
              drillType="brad" 
              size='1/4"' 
              width={140} 
              height={60} 
            />
            <DrillBitGraphic 
              drillType="spade" 
              size='1/2"' 
              width={140} 
              height={60} 
            />
          </ScrollView>
          <Text style={styles.graphicsLabel}>Drill Bit Types</Text>
        </View>
      )}
      */}

      <View style={[styles.headerRow, { backgroundColor: theme.headerBackground }]}>
        <Text style={[styles.headerText, { color: theme.text }]}>Size</Text>
        <Text style={[styles.headerText, { color: theme.text }]}>Decimal</Text>
        <Text style={[styles.headerText, { color: theme.text }]}>Metric</Text>
      </View>

      <FlatList
        data={filteredData}
        renderItem={renderDrillSize}
        keyExtractor={(item, index) => `${selectedCategory}-${index}`}
        style={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  searchContainer: {
    padding: 8,
    paddingBottom: 4,
  },
  searchHeader: {
    fontSize: 12,
    marginBottom: 4,
    fontWeight: '500',
  },
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  searchInput: {
    borderRadius: 8,
    padding: 8,
    fontSize: 14,
    borderWidth: 1,
    width: 150,
  },
  clearButton: {
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderWidth: 1,
  },
  clearButtonText: {
    fontSize: 14,
    fontWeight: '500',
  },
  unitToggleContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  unitToggle: {
    flex: 1,
    borderRadius: 6,
    padding: 6,
    alignItems: 'center',
    borderWidth: 1,
  },
  unitToggleActive: {
  },
  unitToggleText: {
    fontSize: 14,
    fontWeight: '500',
  },
  unitToggleTextActive: {
  },
  categoriesScrollView: {
    flexGrow: 0,
  },
  categoriesContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
  },
  controlsContainer: {
    marginBottom: 4,
  },
  graphicsButton: {
    padding: 8,
    borderRadius: 6,
    borderWidth: 1,
    marginLeft: 8,
  },
  graphicsButtonActive: {
  },
  graphicsButtonText: {
    fontSize: 12,
    fontWeight: '500',
  },
  graphicsButtonTextActive: {
  },
  graphicsContainer: {
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 8,
    padding: 12,
    borderWidth: 1,
  },
  graphicsScroll: {
    flexDirection: 'row',
  },
  graphicsLabel: {
    textAlign: 'center',
    fontSize: 12,
    marginTop: 8,
    fontWeight: '500',
  },
  categoryButton: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    marginHorizontal: 4,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    minWidth: 70,
  },
  selectedCategoryButton: {
  },
  categoryButtonText: {
    fontSize: 14,
    fontWeight: '500',
  },
  selectedCategoryButtonText: {
  },
  headerRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 6,
  },
  headerText: {
    flex: 1,
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  list: {
    flex: 1,
  },
  drillSizeRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderBottomWidth: 1,
    alignItems: 'center',
  },
  evenRow: {
  },
  oddRow: {
  },
  categoryBadge: {
    fontSize: 10,
    fontWeight: '600',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    marginRight: 8,
    textTransform: 'uppercase',
  },
  clearButton: {
    marginTop: 8,
    alignSelf: 'flex-end',
  },
  clearButtonText: {
    fontSize: 14,
    fontWeight: '600',
  },
  favoriteButton: {
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  favoriteIcon: {
    fontSize: 20,
  },
  favoritesToggle: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    marginLeft: 8,
    borderRadius: 8,
    borderWidth: 1,
  },
  favoritesToggleActive: {
  },
  favoritesToggleText: {
    fontSize: 14,
    fontWeight: '600',
  },
  favoritesToggleTextActive: {
  },
  sizeText: {
    flex: 1,
    fontSize: 16,
    textAlign: 'center',
    fontWeight: '500',
  },
  decimalText: {
    flex: 1,
    fontSize: 16,
    textAlign: 'center',
  },
  mmText: {
    flex: 1,
    fontSize: 16,
    textAlign: 'center',
  },
});

export default DrillSizesScreen;