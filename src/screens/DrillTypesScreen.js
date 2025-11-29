import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Platform,
} from 'react-native';
import drillTypesData from '../../drill_types_comprehensive.json';
import { drillTypes as drillMaterials } from '../data/materials';
import { useTheme } from '../contexts/ThemeContext';

const DrillTypesScreen = () => {
  const { theme } = useTheme();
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
      style={[
        styles.categoryButton,
        { backgroundColor: theme.cardBackground, borderColor: theme.border },
        selectedCategory === catKey && { backgroundColor: theme.primary, borderColor: theme.primary }
      ]}
      onPress={() => setSelectedCategory(catKey)}
    >
      <Text style={[
        styles.categoryButtonText,
        { color: theme.textSecondary },
        selectedCategory === catKey && { color: theme.primaryText }
      ]}>
        {label}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={[styles.header, { backgroundColor: theme.headerBackground }]}>
        <Text style={[styles.title, { color: theme.text }]}>Drill Types Reference</Text>
        <Text style={[styles.subtitle, { color: theme.textSecondary }]}>Comprehensive drill bit catalog</Text>
      </View>

      <View style={styles.searchContainer}>
        <TextInput
          style={[styles.searchInput, { backgroundColor: theme.inputBackground, borderColor: theme.border, color: theme.text }]}
          placeholder="Search drill types..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholderTextColor={theme.textSecondary}
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity
            style={[styles.clearButton, { backgroundColor: theme.primary }]}
            onPress={() => setSearchQuery('')}
          >
            <Text style={[styles.clearButtonText, { color: theme.primaryText }]}>✕</Text>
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

      <ScrollView 
        style={styles.contentScroll} 
        showsVerticalScrollIndicator={false}
        decelerationRate="fast"
        scrollEventThrottle={16}
        nestedScrollEnabled={true}
      >
        {filteredData.map((item, index) => (
          <View key={index} style={[styles.drillCard, { backgroundColor: theme.cardBackground, borderColor: theme.border }]}>
            <Text style={[styles.drillType, { color: theme.text }]}>{item.name || item.type}</Text>
            <Text style={[styles.drillDescription, { color: theme.textSecondary }]}>{item.description || item.typical_use}</Text>
            
            {/* For drill materials (HSS, Carbide, etc.) */}
            {item.bestFor && (
              <View style={styles.detailsRow}>
                <Text style={[styles.detailLabel, { color: theme.textSecondary }]}>Best For:</Text>
                <Text style={[styles.detailValue, { color: theme.text }]}>{item.bestFor}</Text>
              </View>
            )}
            {item.advantages && (
              <View style={styles.detailsRow}>
                <Text style={[styles.detailLabel, { color: theme.textSecondary }]}>Advantages:</Text>
                <Text style={[styles.detailValue, { color: theme.text }]}>{item.advantages}</Text>
              </View>
            )}
            {item.disadvantages && (
              <View style={styles.detailsRow}>
                <Text style={[styles.detailLabel, { color: theme.textSecondary }]}>Disadvantages:</Text>
                <Text style={[styles.detailValue, { color: theme.text }]}>{item.disadvantages}</Text>
              </View>
            )}
            {item.maxDepth && (
              <View style={styles.detailsRow}>
                <Text style={[styles.detailLabel, { color: theme.textSecondary }]}>Max Depth:</Text>
                <Text style={[styles.detailValue, styles.highlightValue, { color: theme.primary }]}>{item.maxDepth}</Text>
              </View>
            )}
            {item.feedRange && (
              <View style={styles.detailsRow}>
                <Text style={[styles.detailLabel, { color: theme.textSecondary }]}>Feed Rate:</Text>
                <Text style={[styles.detailValue, styles.highlightValue, { color: theme.primary }]}>{item.feedRange}</Text>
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
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 16,
    borderBottomWidth: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: 14,
    marginTop: 4,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    margin: 12,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
  },
  searchInput: {
    flex: 1,
    height: 44,
    fontSize: 16,
  },
  clearButton: {
    padding: 8,
    borderRadius: 4,
  },
  clearButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  categoriesScroll: {
    maxHeight: 80,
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
    paddingVertical: 18,
    borderRadius: 20,
    marginRight: 8,
    borderWidth: 1,
    minWidth: 105,
    minHeight: 50,
  },
  selectedCategoryButton: {
  },
  categoryButtonText: {
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
  selectedCategoryButtonText: {
  },
  contentScroll: {
    flex: 1,
    padding: 12,
  },
  drillCard: {
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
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
    marginBottom: 8,
  },
  drillDescription: {
    fontSize: 14,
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
