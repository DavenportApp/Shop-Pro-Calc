import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  Platform,
} from 'react-native';
import drillTypesData from '../../drill_types_comprehensive.json';
import { drillTypes as drillMaterials } from '../data/materials';

const DrillTypesScreen = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('materials');

  const categories = [
    { key: 'materials', label: 'By Material', data: drillMaterials },
    { key: 'length', label: 'By Length', data: drillTypesData.drill_types.by_length_series },
    { key: 'flute', label: 'By Flute/Helix', data: drillTypesData.drill_types.by_flute_helix_design },
    { key: 'point', label: 'By Point', data: drillTypesData.drill_types.by_point_geometry },
    { key: 'shank', label: 'By Shank', data: drillTypesData.drill_types.by_shank_type },
    { key: 'function', label: 'By Function', data: drillTypesData.drill_types.by_hole_making_function },
    { key: 'coating', label: 'By Coating', data: drillTypesData.drill_types.by_material_coating },
    { key: 'specialized', label: 'Specialized', data: drillTypesData.drill_types.by_specialized_application },
  ];

  const getCurrentData = () => {
    const category = categories.find(cat => cat.key === selectedCategory);
    return category ? category.data : [];
  };

  const filteredData = getCurrentData().filter(item => {
    const searchLower = searchQuery.toLowerCase();
    return (
      item.type?.toLowerCase().includes(searchLower) ||
      item.name?.toLowerCase().includes(searchLower) ||
      item.description?.toLowerCase().includes(searchLower) ||
      item.bestFor?.toLowerCase().includes(searchLower)
    );
  });

  const CategoryButton = ({ catKey, label }) => (
    <TouchableOpacity
      style={[styles.categoryButton, selectedCategory === catKey && styles.selectedCategoryButton]}
      onPress={() => setSelectedCategory(catKey)}
    >
      <Text style={[styles.categoryButtonText, selectedCategory === catKey && styles.selectedCategoryButtonText]}>
        {label}
      </Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Drill Types Reference</Text>
        <Text style={styles.subtitle}>Comprehensive drill bit catalog</Text>
      </View>

      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search drill types..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholderTextColor="#999"
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity
            style={styles.clearButton}
            onPress={() => setSearchQuery('')}
          >
            <Text style={styles.clearButtonText}>✕</Text>
          </TouchableOpacity>
        )}
      </View>

      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        style={styles.categoriesScroll}
        contentContainerStyle={styles.categoriesContainer}
      >
        {categories.map(cat => (
          <CategoryButton key={cat.key} catKey={cat.key} label={cat.label} />
        ))}
      </ScrollView>

      <ScrollView style={styles.contentScroll} showsVerticalScrollIndicator={false}>
        {filteredData.map((item, index) => (
          <View key={index} style={styles.drillCard}>
            <Text style={styles.drillType}>{item.name || item.type}</Text>
            <Text style={styles.drillDescription}>{item.description || item.typical_use}</Text>
            
            {/* For drill materials (HSS, Carbide, etc.) */}
            {item.bestFor && (
              <View style={styles.detailsRow}>
                <Text style={styles.detailLabel}>Best For:</Text>
                <Text style={styles.detailValue}>{item.bestFor}</Text>
              </View>
            )}
            {item.advantages && (
              <View style={styles.detailsRow}>
                <Text style={styles.detailLabel}>Advantages:</Text>
                <Text style={styles.detailValue}>{item.advantages}</Text>
              </View>
            )}
            {item.disadvantages && (
              <View style={styles.detailsRow}>
                <Text style={styles.detailLabel}>Disadvantages:</Text>
                <Text style={styles.detailValue}>{item.disadvantages}</Text>
              </View>
            )}
            {item.maxDepth && (
              <View style={styles.detailsRow}>
                <Text style={styles.detailLabel}>Max Depth:</Text>
                <Text style={[styles.detailValue, styles.highlightValue]}>{item.maxDepth}</Text>
              </View>
            )}
            {item.feedRange && (
              <View style={styles.detailsRow}>
                <Text style={styles.detailLabel}>Feed Rate:</Text>
                <Text style={[styles.detailValue, styles.highlightValue]}>{item.feedRange}</Text>
              </View>
            )}
            {item.peckingCycle && (
              <View style={styles.detailsRow}>
                <Text style={styles.detailLabel}>Pecking Cycle:</Text>
                <Text style={[styles.detailValue, styles.warningValue]}>{item.peckingCycle}</Text>
              </View>
            )}
            
            {/* For drill type categories */}
            {item.shank && (
              <View style={styles.detailsRow}>
                <Text style={styles.detailLabel}>Shank:</Text>
                <Text style={styles.detailValue}>{item.shank}</Text>
              </View>
            )}
            {item.point && (
              <View style={styles.detailsRow}>
                <Text style={styles.detailLabel}>Point:</Text>
                <Text style={styles.detailValue}>{item.point}</Text>
              </View>
            )}
            {item.material && (
              <View style={styles.detailsRow}>
                <Text style={styles.detailLabel}>Material:</Text>
                <Text style={styles.detailValue}>{item.material}</Text>
              </View>
            )}
          </View>
        ))}
        {filteredData.length === 0 && (
          <View style={styles.noResults}>
            <Text style={styles.noResultsText}>No drill types found matching "{searchQuery}"</Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    padding: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    margin: 12,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  searchInput: {
    flex: 1,
    height: 44,
    fontSize: 16,
    color: '#333',
  },
  clearButton: {
    padding: 8,
  },
  clearButtonText: {
    fontSize: 18,
    color: '#999',
  },
  categoriesScroll: {
    maxHeight: 50,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  categoriesContainer: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    gap: 8,
  },
  categoryButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
    marginRight: 8,
  },
  selectedCategoryButton: {
    backgroundColor: '#007AFF',
  },
  categoryButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  selectedCategoryButtonText: {
    color: '#fff',
  },
  contentScroll: {
    flex: 1,
    padding: 12,
  },
  drillCard: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    ...Platform.select({
      web: {
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
      },
      default: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 2,
      },
    }),
  },
  drillType: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#007AFF',
    marginBottom: 8,
  },
  drillDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 8,
  },
  detailsRow: {
    flexDirection: 'row',
    marginTop: 4,
  },
  detailLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#333',
    marginRight: 8,
  },
  detailValue: {
    fontSize: 13,
    color: '#666',
    flex: 1,
  },
  highlightValue: {
    color: '#1971c2',
    fontWeight: '600',
  },
  warningValue: {
    color: '#e67700',
    fontWeight: '500',
  },
  noResults: {
    padding: 32,
    alignItems: 'center',
  },
  noResultsText: {
    fontSize: 16,
    color: '#999',
    textAlign: 'center',
  },
});

export default DrillTypesScreen;
