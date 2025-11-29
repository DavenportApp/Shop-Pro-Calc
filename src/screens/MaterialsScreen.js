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
} from 'react-native';
import { materials, cuttingParameters } from '../data/materials';
import speedsData from '../data/speeds.json';
import { useTheme } from '../contexts/ThemeContext';

const MaterialsScreen = () => {
  const { theme } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTab, setSelectedTab] = useState('materials');
  const [expandedMaterial, setExpandedMaterial] = useState(null);
  const [drillDiameter, setDrillDiameter] = useState('');
  const [unitType, setUnitType] = useState('inch'); // 'inch' or 'mm'
  const [stockShape, setStockShape] = useState('round'); // 'round', 'hex', 'square'

  const filteredMaterials = materials.map(category => ({
    ...category,
    materials: category.materials.filter(material =>
      material.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (material.notes && material.notes.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (material.hardness && material.hardness.toLowerCase().includes(searchQuery.toLowerCase()))
    )
  })).filter(category => category.materials.length > 0);

  // Convert speeds data to array and filter
  const speedsArray = Object.entries(speedsData).map(([name, data]) => ({
    name,
    sfm: data.sfm,
    density: data.density
  }));

  const filteredSpeeds = speedsArray.filter(item =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Calculate RPM: RPM = (SFM × 3.82) / Diameter(inches)
  // Or for metric: RPM = (SFM × 3.82) / (Diameter(mm) / 25.4)
  // For non-round stock, use the distance across corners (largest diameter)
  const calculateRPM = (sfm, diameter, unit, shape) => {
    if (!diameter || diameter <= 0) return null;
    
    // Calculate effective diameter based on stock shape
    let effectiveDiameter = diameter;
    if (shape === 'hex') {
      // Hex: distance across corners = diameter × 1.1547 (2 / √3)
      effectiveDiameter = diameter * 1.1547;
    } else if (shape === 'square') {
      // Square: distance across corners = diameter × 1.4142 (√2)
      effectiveDiameter = diameter * 1.4142;
    }
    // For 'round', effectiveDiameter remains the same
    
    const diameterInches = unit === 'mm' ? effectiveDiameter / 25.4 : effectiveDiameter;
    return Math.round((sfm * 3.82) / diameterInches);
  };

  const renderMaterialsAndParameters = () => (
    <ScrollView 
      style={styles.combinedContainer}
      decelerationRate="fast"
      scrollEventThrottle={16}
      nestedScrollEnabled={true}
    >
      {/* Materials by Category */}
      {filteredMaterials.map((category) => (
        <View key={category.category} style={styles.categoryContainer}>
          <View style={styles.categoryHeader}>
            <Text style={styles.categoryTitle}>{category.category}</Text>
            <Text style={styles.categoryDensity}>Density: {category.density} lb/in³</Text>
          </View>
          {category.materials.map((material) => (
            <TouchableOpacity
              key={material.name}
              style={styles.materialCard}
              onPress={() => setExpandedMaterial(expandedMaterial === material.name ? null : material.name)}
            >
              <View style={styles.materialHeader}>
                <Text style={styles.materialName}>{material.name}</Text>
                <Text style={styles.machinabilityBadge}>M: {material.machinability}%</Text>
              </View>
              <Text style={styles.materialHardness}>Hardness: {material.hardness || "N/A"}</Text>
              {material.notes && <Text style={styles.materialNotes}>{material.notes}</Text>}
              
              {expandedMaterial === material.name && (
                <View style={styles.expandedContent}>
                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Machinability Rating:</Text>
                    <Text style={styles.detailText}>{material.machinability}% of B1112 baseline</Text>
                  </View>
                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Typical Hardness:</Text>
                    <Text style={styles.detailText}>{material.hardness || "Varies"}</Text>
                  </View>
                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Material Density:</Text>
                    <Text style={styles.detailText}>{category.density} lb/in³</Text>
                  </View>
                  {material.notes && (
                    <View style={styles.detailRow}>
                      <Text style={styles.detailLabel}>Notes:</Text>
                      <Text style={styles.detailText}>{material.notes}</Text>
                    </View>
                  )}
                </View>
              )}
            </TouchableOpacity>
          ))}
        </View>
      ))}

      {/* Machinability Reference */}
      <View style={styles.parametersSection}>
        <Text style={styles.sectionTitle}>Machinability Reference</Text>
        <View style={styles.referenceBox}>
          <Text style={styles.referenceText}>• B1112 cold-drawn steel = 100% baseline</Text>
          <Text style={styles.referenceText}>• 12L14 leaded steel ≈ 170% (easiest to machine)</Text>
          <Text style={styles.referenceText}>• Higher % = easier to machine</Text>
          <Text style={styles.referenceText}>• Lower % = more difficult/slower to machine</Text>
        </View>
      </View>

      {/* Cutting Parameters Reference */}
      <View style={styles.parametersSection}>
        <Text style={styles.sectionTitle}>Cutting Parameters Reference</Text>
        
        <View style={styles.parameterSection}>
          <Text style={styles.parameterCategory}>Steel</Text>
          {Object.entries(cuttingParameters.steel).map(([type, params]) => (
            <View key={type} style={styles.parameterRow}>
              <Text style={styles.parameterType}>{type.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}</Text>
              <Text style={styles.parameterValue}>Speed: {params.speed}</Text>
              <Text style={styles.parameterValue}>Feed: {params.feed}</Text>
            </View>
          ))}
        </View>

        <View style={styles.parameterSection}>
          <Text style={styles.parameterCategory}>Aluminum</Text>
          {Object.entries(cuttingParameters.aluminum).map(([type, params]) => (
            <View key={type} style={styles.parameterRow}>
              <Text style={styles.parameterType}>{type}</Text>
              <Text style={styles.parameterValue}>Speed: {params.speed}</Text>
              <Text style={styles.parameterValue}>Feed: {params.feed}</Text>
            </View>
          ))}
        </View>

        <View style={styles.parameterSection}>
          <Text style={styles.parameterCategory}>Brass</Text>
          {Object.entries(cuttingParameters.brass).map(([type, params]) => (
            <View key={type} style={styles.parameterRow}>
              <Text style={styles.parameterType}>{type.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}</Text>
              <Text style={styles.parameterValue}>Speed: {params.speed}</Text>
              <Text style={styles.parameterValue}>Feed: {params.feed}</Text>
            </View>
          ))}
        </View>

        <View style={styles.parameterSection}>
          <Text style={styles.parameterCategory}>Plastics</Text>
          {Object.entries(cuttingParameters.plastics).map(([type, params]) => (
            <View key={type} style={styles.parameterRow}>
              <Text style={styles.parameterType}>{type}</Text>
              <Text style={styles.parameterValue}>Speed: {params.speed}</Text>
              <Text style={styles.parameterValue}>Feed: {params.feed}</Text>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );

  const renderSpeedsAndFeeds = () => {
    const diameter = parseFloat(drillDiameter);
    const showRPM = diameter && diameter > 0;

    return (
      <View style={styles.speedsContainer}>
        <Text style={styles.sectionTitle}>Cutting Speeds & RPM Calculator</Text>
        
        {/* RPM Calculator */}
        <View style={styles.calculatorCard}>
          <Text style={styles.calculatorTitle}>Calculate RPM</Text>
          
          {/* Stock Shape Selector */}
          <View style={styles.shapeSelector}>
            <Text style={styles.shapeSelectorLabel}>Stock Shape:</Text>
            <View style={styles.shapeButtons}>
              <TouchableOpacity
                style={[styles.shapeButton, stockShape === 'round' && styles.shapeButtonActive]}
                onPress={() => setStockShape('round')}
              >
                <Text style={[styles.shapeButtonText, stockShape === 'round' && styles.shapeButtonTextActive]}>
                  ⭕ Round
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.shapeButton, stockShape === 'hex' && styles.shapeButtonActive]}
                onPress={() => setStockShape('hex')}
              >
                <Text style={[styles.shapeButtonText, stockShape === 'hex' && styles.shapeButtonTextActive]}>
                  ⬡ Hex
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.shapeButton, stockShape === 'square' && styles.shapeButtonActive]}
                onPress={() => setStockShape('square')}
              >
                <Text style={[styles.shapeButtonText, stockShape === 'square' && styles.shapeButtonTextActive]}>
                  ◻ Square
                </Text>
              </TouchableOpacity>
            </View>
          </View>
          
          <View style={styles.calculatorRow}>
            <View style={styles.unitToggle}>
              <TouchableOpacity
                style={[styles.unitButton, unitType === 'inch' && styles.unitButtonActive]}
                onPress={() => setUnitType('inch')}
              >
                <Text style={[styles.unitButtonText, unitType === 'inch' && styles.unitButtonTextActive]}>
                  Inches
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.unitButton, unitType === 'mm' && styles.unitButtonActive]}
                onPress={() => setUnitType('mm')}
              >
                <Text style={[styles.unitButtonText, unitType === 'mm' && styles.unitButtonTextActive]}>
                  mm
                </Text>
              </TouchableOpacity>
            </View>
            <View style={styles.diameterInput}>
              <Text style={styles.inputLabel}>Stock Diameter:</Text>
              <TextInput
                style={styles.calculatorInput}
                placeholder={unitType === 'inch' ? 'e.g., 0.25' : 'e.g., 6.35'}
                keyboardType="decimal-pad"
                value={drillDiameter}
                onChangeText={setDrillDiameter}
              />
            </View>
          </View>
          <Text style={styles.calculatorNote}>
            Formula: RPM = (SFM × 3.82) / Diameter{stockShape !== 'round' && ` (${stockShape === 'hex' ? 'Hex: ×1.155' : 'Square: ×1.414'} for corners)`}
          </Text>
          {stockShape !== 'round' && diameter && parseFloat(diameter) > 0 && (
            <Text style={styles.calculatorWarning}>
              ⚠️ Using {stockShape} stock: Effective diameter = {stockShape === 'hex' 
                ? (parseFloat(diameter) * 1.1547).toFixed(4) 
                : (parseFloat(diameter) * 1.4142).toFixed(4)}{unitType === 'inch' ? '"' : 'mm'} (across corners)
            </Text>
          )}
        </View>

        {/* Materials Table */}
        <View style={styles.tableContainer}>
          <View style={styles.tableHeader}>
            <Text style={[styles.tableHeaderText, styles.materialNameColumn]}>Material</Text>
            <Text style={[styles.tableHeaderText, styles.sfmColumn]} numberOfLines={1}>SFM</Text>
            <Text style={[styles.tableHeaderText, styles.densityColumn]}>Density{"\n"}(lb/in³)</Text>
            <Text style={[styles.tableHeaderText, styles.rpmColumn]} numberOfLines={1}>RPM</Text>
          </View>
          <FlatList
            data={filteredSpeeds}
            keyExtractor={(item) => item.name}
            renderItem={({ item }) => {
              const rpm = showRPM ? calculateRPM(item.sfm, diameter, unitType, stockShape) : null;
              return (
                <View style={styles.tableRow}>
                  <Text style={[styles.tableCell, styles.materialNameColumn]}>{item.name}</Text>
                  <Text style={[styles.tableCell, styles.sfmColumn, styles.sfmText]}>{item.sfm}</Text>
                  <Text style={[styles.tableCell, styles.densityColumn]}>{item.density}</Text>
                  <Text style={[styles.tableCell, styles.rpmColumn, styles.rpmText]}>
                    {rpm ? rpm.toLocaleString() : '--'}
                  </Text>
                </View>
              );
            }}
            showsVerticalScrollIndicator={true}
          />
        </View>
      </View>
    );
  };

  const TabButton = ({ title, tab, isSelected }) => (
    <TouchableOpacity
      style={[
        styles.tabButton,
        { backgroundColor: theme.cardBackground, borderColor: theme.border },
        isSelected && { backgroundColor: theme.primary, borderColor: theme.primary }
      ]}
      onPress={() => setSelectedTab(tab)}
    >
      <Text style={[
        styles.tabButtonText,
        { color: theme.textSecondary },
        isSelected && { color: theme.primaryText }
      ]}>
        {title}
      </Text>
    </TouchableOpacity>
  );

  const renderContent = () => {
    switch (selectedTab) {
      case 'materials':
        return renderMaterialsAndParameters();
      case 'speeds':
        return renderSpeedsAndFeeds();
      default:
        return null;
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.searchContainer}>
        <TextInput
          style={[styles.searchInput, { backgroundColor: theme.inputBackground, borderColor: theme.border, color: theme.text }]}
          placeholder="Search materials, drill types..."
          placeholderTextColor={theme.textSecondary}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      <View style={styles.tabsContainer}>
        <TabButton
          title="Materials & Parameters"
          tab="materials"
          isSelected={selectedTab === 'materials'}
        />
        <TabButton
          title="Speeds & Feeds"
          tab="speeds"
          isSelected={selectedTab === 'speeds'}
        />
      </View>

      <View style={styles.contentContainer}>
        {renderContent()}
      </View>
    </View>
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
  tabsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  tabButton: {
    flex: 1,
    backgroundColor: 'white',
    padding: 8,
    marginHorizontal: 4,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e1e5e9',
  },
  selectedTabButton: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  tabButtonText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#666',
  },
  selectedTabButtonText: {
    color: 'white',
  },
  contentContainer: {
    flex: 1,
    paddingHorizontal: 16,
  },
  combinedContainer: {
    flex: 1,
  },
  categoryContainer: {
    marginBottom: 24,
  },
  categoryTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
    paddingHorizontal: 4,
  },
  materialCard: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 16,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#e1e5e9',
  },
  categoryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  categoryDensity: {
    fontSize: 14,
    color: '#666',
    fontStyle: 'italic',
  },
  materialHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  materialName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
  },
  machinabilityBadge: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#fff',
    backgroundColor: '#007bff',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  materialHardness: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  materialNotes: {
    fontSize: 13,
    color: '#888',
    fontStyle: 'italic',
    marginBottom: 4,
  },
  expandedContent: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#e1e5e9',
  },
  detailRow: {
    marginBottom: 8,
  },
  detailLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 2,
  },
  detailText: {
    fontSize: 14,
    color: '#666',
  },
  parametersContainer: {
    flex: 1,
  },
  parametersSection: {
    marginTop: 24,
    paddingTop: 24,
    borderTopWidth: 2,
    borderTopColor: '#007AFF',
  },
  referenceBox: {
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#007bff',
  },
  referenceText: {
    fontSize: 14,
    color: '#333',
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
    textAlign: 'center',
  },
  parameterSection: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#e1e5e9',
  },
  parameterCategory: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  parameterRow: {
    marginBottom: 12,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f3f4',
  },
  parameterType: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  parameterValue: {
    fontSize: 14,
    color: '#666',
    marginLeft: 8,
  },
  speedsContainer: {
    flex: 1,
  },
  calculatorCard: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#e1e5e9',
  },
  calculatorTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  calculatorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 8,
  },
  unitToggle: {
    flexDirection: 'row',
    backgroundColor: '#f8f9fa',
    borderRadius: 6,
    padding: 2,
  },
  unitButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 4,
  },
  unitButtonActive: {
    backgroundColor: '#007AFF',
  },
  unitButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#666',
  },
  unitButtonTextActive: {
    color: 'white',
  },
  diameterInput: {
    flex: 1,
  },
  inputLabel: {
    fontSize: 12,
    fontWeight: '500',
    color: '#495057',
    marginBottom: 4,
  },
  calculatorInput: {
    backgroundColor: '#f8f9fa',
    borderRadius: 6,
    padding: 10,
    fontSize: 14,
    borderWidth: 1,
    borderColor: '#e1e5e9',
  },
  calculatorNote: {
    fontSize: 11,
    color: '#868e96',
    fontStyle: 'italic',
    marginTop: 4,
  },
  calculatorWarning: {
    fontSize: 11,
    color: '#e67700',
    fontWeight: '600',
    marginTop: 6,
    backgroundColor: '#fff3e0',
    padding: 8,
    borderRadius: 4,
    borderLeftWidth: 3,
    borderLeftColor: '#e67700',
  },
  shapeSelector: {
    marginBottom: 12,
  },
  shapeSelectorLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#495057',
    marginBottom: 6,
  },
  shapeButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  shapeButton: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 8,
    backgroundColor: '#f8f9fa',
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#e1e5e9',
    alignItems: 'center',
  },
  shapeButtonActive: {
    backgroundColor: '#e7f5ff',
    borderColor: '#1971c2',
  },
  shapeButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#666',
  },
  shapeButtonTextActive: {
    color: '#1971c2',
  },
  tableContainer: {
    backgroundColor: 'white',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e1e5e9',
    overflow: 'hidden',
    flex: 1,
    maxHeight: 500,
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#e9ecef',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderBottomWidth: 2,
    borderBottomColor: '#d1dce5',
  },
  tableHeaderText: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#495057',
    textAlign: 'center',
  },
  tableRow: {
    flexDirection: 'row',
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f3f4',
  },
  tableCell: {
    fontSize: 14,
    color: '#333',
    textAlign: 'center',
  },
  materialNameColumn: {
    width: 145,
    textAlign: 'left',
    paddingRight: 4,
  },
  sfmColumn: {
    width: 50,
  },
  densityColumn: {
    width: 70,
  },
  rpmColumn: {
    width: 60,
  },
  sfmText: {
    color: '#1971c2',
    fontWeight: '600',
  },
  rpmText: {
    color: '#28a745',
    fontWeight: '600',
  },
});

export default MaterialsScreen;