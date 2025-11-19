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
// import DrillBitGraphic from '../components/DrillBitGraphic'; // Temporarily disabled for web
import WebHeader from '../components/WebHeader';

const DrillSizesScreen = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showGraphics, setShowGraphics] = useState(false);

  const getDataByCategory = () => {
    switch (selectedCategory) {
      case 'number':
        return drillSizes.map(item => ({ ...item, category: 'Number' }));
      case 'fractional':
        return fractionalDrillSizes.map(item => ({ ...item, category: 'Fractional' }));
      case 'metric':
        return metricDrillSizes.map(item => ({ ...item, category: 'Metric' }));
      case 'all':
        return [
          ...drillSizes.map(item => ({ ...item, category: 'Number' })),
          ...fractionalDrillSizes.map(item => ({ ...item, category: 'Fractional' })),
          ...metricDrillSizes.map(item => ({ ...item, category: 'Metric' })),
        ];
      default:
        return drillSizes.map(item => ({ ...item, category: 'Number' }));
    }
  };

  const searchAllCategories = (query) => {
    if (!query || query.trim() === '') {
      return getDataByCategory();
    }

    // Try to parse as a number for tolerance search
    const numQuery = parseFloat(query);
    const tolerance = 0.003;
    
    const allData = [
      ...drillSizes.map(item => ({ ...item, category: 'Number' })),
      ...fractionalDrillSizes.map(item => ({ ...item, category: 'Fractional' })),
      ...metricDrillSizes.map(item => ({ ...item, category: 'Metric' })),
    ];

    // If numeric search, use tolerance
    if (!isNaN(numQuery)) {
      return allData.filter(item => {
        const decimalValue = parseFloat(item.decimal);
        const mmValue = parseFloat(item.mm);
        
        // Check decimal inch value
        if (!isNaN(decimalValue) && Math.abs(decimalValue - numQuery) <= tolerance) {
          return true;
        }
        
        // Check mm value
        if (!isNaN(mmValue) && Math.abs(mmValue - numQuery) <= tolerance) {
          return true;
        }
        
        return false;
      }).sort((a, b) => {
        // Sort by closest match
        const aDist = Math.min(
          Math.abs(parseFloat(a.decimal) - numQuery),
          Math.abs(parseFloat(a.mm) - numQuery)
        );
        const bDist = Math.min(
          Math.abs(parseFloat(b.decimal) - numQuery),
          Math.abs(parseFloat(b.mm) - numQuery)
        );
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

  const renderDrillSize = ({ item }) => (
    <View style={styles.drillSizeRow}>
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
        <TextInput
          style={styles.searchInput}
          placeholder="Search drill sizes..."
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>
      <View style={styles.controlsContainer}>
        <View style={styles.categoriesContainer}>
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
            title="Metric"
            category="metric"
            isSelected={selectedCategory === 'metric'}
          />
        </View>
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
  searchInput: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#e1e5e9',
  },
  categoriesContainer: {
    flexDirection: 'row',
    flex: 1,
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
    flex: 1,
    backgroundColor: 'white',
    padding: 12,
    marginHorizontal: 4,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e1e5e9',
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
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#e1e5e9',
    alignItems: 'center',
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