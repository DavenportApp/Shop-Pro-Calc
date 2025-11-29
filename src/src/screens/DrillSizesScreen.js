import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  SafeAreaView,
  ScrollView,
  Platform,
} from 'react-native';
import { drillSizes, fractionalDrillSizes, metricDrillSizes } from '../data/drillSizes';

// Separate letter and number drill sizes
const letterDrillSizes = drillSizes.filter(item => /^[A-Z]$/.test(item.size));
const numberDrillSizes = drillSizes.filter(item => /^#/.test(item.size));
// import DrillBitGraphic from '../components/DrillBitGraphic'; // Temporarily disabled for web
import WebHeader from '../components/WebHeader';

const DrillSizesScreen = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showGraphics, setShowGraphics] = useState(false);
  const [searchUnit, setSearchUnit] = useState('inch'); // 'inch' or 'mm'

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

  const filteredData = searchQuery ? searchAllCategories(searchQuery) : getDataByCategory();

  const renderDrillSize = ({ item, index }) => (
    <View style={[styles.drillSizeRow, index % 2 === 0 ? styles.evenRow : styles.oddRow]}>
      {searchQuery && (
        <Text style={styles.categoryBadge}>{item.category}</Text>
      )}
      <Text style={styles.sizeText}>{item.size}</Text>
      <Text style={styles.decimalText}>{item.decimal}"</Text>
      <Text style={styles.mmText}>{item.mm}mm</Text>
    </View>
  );

  const CategoryButton = ({ title, category, isSelected }) => (
    <TouchableOpacity
      style={[styles.categoryButton, isSelected && styles.selectedCategoryButton]}
      onPress={() => setSelectedCategory(category)}
    >
      <Text style={[styles.categoryButtonText, isSelected && styles.selectedCategoryButtonText]}>
        {title}
      </Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <WebHeader 
        title="Drill Size Chart" 
        subtitle="Number, Fractional & Metric Drill Sizes"
      />
      <View style={styles.searchContainer}>
        <Text style={styles.searchHeader}>Find drills within ±0.005" (±0.15mm)</Text>
        <View style={styles.searchInputContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder={searchUnit === 'inch' ? "Search diameter (inches)..." : "Search diameter (mm)..."}
            value={searchQuery}
            onChangeText={setSearchQuery}
            keyboardType="numeric"
          />
          <TouchableOpacity 
            style={styles.clearButton}
            onPress={() => setSearchQuery('')}
          >
            <Text style={styles.clearButtonText}>Clear</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.unitToggleContainer}>
          <TouchableOpacity
            style={[styles.unitToggle, searchUnit === 'inch' && styles.unitToggleActive]}
            onPress={() => setSearchUnit('inch')}
          >
            <Text style={[styles.unitToggleText, searchUnit === 'inch' && styles.unitToggleTextActive]}>Inch</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.unitToggle, searchUnit === 'mm' && styles.unitToggleActive]}
            onPress={() => setSearchUnit('mm')}
          >
            <Text style={[styles.unitToggleText, searchUnit === 'mm' && styles.unitToggleTextActive]}>mm</Text>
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

      <View style={styles.headerRow}>
        <Text style={styles.headerText}>Size</Text>
        <Text style={styles.headerText}>Decimal</Text>
        <Text style={styles.headerText}>Metric</Text>
      </View>

      <FlatList
        data={filteredData}
        renderItem={renderDrillSize}
        keyExtractor={(item, index) => `${selectedCategory}-${index}`}
        style={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  searchContainer: {
    padding: 16,
  },
  searchHeader: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
    fontWeight: '500',
  },
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  searchInput: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#e1e5e9',
    width: 150,
  },
  clearButton: {
    backgroundColor: '#007AFF',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderWidth: 1,
    borderColor: '#007AFF',
  },
  clearButtonText: {
    fontSize: 14,
    color: 'white',
    fontWeight: '500',
  },
  unitToggleContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  unitToggle: {
    flex: 1,
    backgroundColor: 'white',
    borderRadius: 6,
    padding: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e1e5e9',
  },
  unitToggleActive: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  unitToggleText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#666',
  },
  unitToggleTextActive: {
    color: 'white',
  },
  categoriesScrollView: {
    flexGrow: 0,
  },
  categoriesContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
  },
  controlsContainer: {
    marginBottom: 16,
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
    backgroundColor: 'white',
    paddingVertical: 12,
    paddingHorizontal: 20,
    marginHorizontal: 4,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e1e5e9',
    minWidth: 100,
  },
  selectedCategoryButton: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  categoryButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#666',
  },
  selectedCategoryButtonText: {
    color: 'white',
  },
  headerRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#e9ecef',
  },
  headerText: {
    flex: 1,
    fontSize: 16,
    fontWeight: 'bold',
    color: '#495057',
    textAlign: 'center',
  },
  list: {
    flex: 1,
  },
  drillSizeRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e1e5e9',
    alignItems: 'center',
  },
  evenRow: {
    backgroundColor: 'white',
  },
  oddRow: {
    backgroundColor: '#D1E7FF',
  },
  categoryBadge: {
    fontSize: 10,
    fontWeight: '600',
    color: '#007AFF',
    backgroundColor: '#E8F4FF',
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
    color: '#007AFF',
    fontSize: 14,
    fontWeight: '600',
  },
  sizeText: {
    flex: 1,
    fontSize: 16,
    textAlign: 'center',
    color: '#333',
    fontWeight: '500',
  },
  decimalText: {
    flex: 1,
    fontSize: 16,
    textAlign: 'center',
    color: '#666',
  },
  mmText: {
    flex: 1,
    fontSize: 16,
    textAlign: 'center',
    color: '#666',
  },
});

export default DrillSizesScreen;