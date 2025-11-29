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
  Image,
} from 'react-native';
import { threadCharts } from '../data/threadCharts';
// import ThreadGraphic from '../components/ThreadGraphic'; // Temporarily disabled for web
import ThreadDetailModal from '../components/ThreadDetailModal';

const ThreadChartsScreen = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('metric');
  const [showGraphics, setShowGraphics] = useState(true);
  const [selectedThread, setSelectedThread] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [showCalculator, setShowCalculator] = useState(false);
  const [customMajorDiameter, setCustomMajorDiameter] = useState('');
  const [customTPI, setCustomTPI] = useState('');
  const [customPitch, setCustomPitch] = useState('');
  const [threadType, setThreadType] = useState('unified'); // 'unified' or 'metric'
  const [calculatedResults, setCalculatedResults] = useState(null);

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
    return threadCharts[selectedCategory] || [];
  };

  const filteredData = getDataByCategory().filter(item =>
    item.size.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (item.pitch && item.pitch.includes(searchQuery)) ||
    (item.tapDrill && item.tapDrill.toLowerCase().includes(searchQuery.toLowerCase())) ||
    (item.decimal && item.decimal.includes(searchQuery))
  );

  const renderThreadSize = ({ item }) => (
    <View style={styles.threadRow}>
      <Text style={styles.sizeText}>{item.size}</Text>
      {item.pitch && <Text style={styles.pitchText}>{item.pitch}</Text>}
      <Text style={styles.tapDrillText}>{item.tapDrill}</Text>
      <Text style={styles.decimalText}>{item.decimal}"</Text>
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

  // Calculate comprehensive thread specifications
  const calculateThreadSpecs = (item) => {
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
      <View style={styles.headerRow}>
        <Text style={[styles.headerText, styles.fixedColumn]}>Thread</Text>
        <Text style={[styles.headerText, styles.dataColumn]}>Tap Cut</Text>
        <Text style={[styles.headerText, styles.dataColumn]}>Roll Tap</Text>
        <Text style={[styles.headerText, styles.dataColumn]}>ID Minor</Text>
        <Text style={[styles.headerText, styles.dataColumn]}>OD Major</Text>
        <Text style={[styles.headerText, styles.dataColumn]}>OD Pitch</Text>
        <Text style={[styles.headerText, styles.dataColumn]}>OD Minor</Text>
        <Text style={[styles.headerText, styles.dataColumn]}>Blk Cut</Text>
        <Text style={[styles.headerText, styles.dataColumn]}>Blk Roll</Text>
      </View>
    );
  };

  const renderThreadRow = ({ item, index }) => {
    const handlePress = () => {
      setSelectedThread(item);
      setShowModal(true);
    };

    const specs = calculateThreadSpecs(item);

    return (
      <TouchableOpacity onPress={handlePress}>
        <View style={[styles.threadRow, index % 2 === 0 ? styles.evenRow : styles.oddRow]}>
          <Text style={[styles.sizeText, styles.fixedColumn]}>{item.size}</Text>
          <Text style={[styles.dataText, styles.dataColumn]}>{item.tapDrill}</Text>
          <Text style={[styles.dataText, styles.dataColumn]}>{item.rollDrill || '-'}</Text>
          <Text style={[styles.dataText, styles.dataColumn]}>{specs.idMinorDia}{specs.unit}</Text>
          <Text style={[styles.dataText, styles.dataColumn]}>{specs.majorDia}{specs.unit}</Text>
          <Text style={[styles.dataText, styles.dataColumn, styles.highlightText]}>{specs.pitchDia}{specs.unit}</Text>
          <Text style={[styles.dataText, styles.dataColumn]}>{specs.minorDia}{specs.unit}</Text>
          <Text style={[styles.dataText, styles.dataColumn, styles.blankText]}>{specs.blankDiaCut}{specs.unit}</Text>
          <Text style={[styles.dataText, styles.dataColumn, styles.blankText]}>{specs.blankDiaRolled}{specs.unit}</Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search thread sizes..."
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesScroll}>
        <View style={styles.categoriesContainer}>
          <CategoryButton title="UNC" category="unc" isSelected={selectedCategory === 'unc'} />
          <CategoryButton title="UNF" category="unf" isSelected={selectedCategory === 'unf'} />
          <CategoryButton title="Metric" category="metric" isSelected={selectedCategory === 'metric'} />
          <CategoryButton title="Metric Fine" category="metric_fine" isSelected={selectedCategory === 'metric_fine'} />
          <CategoryButton title="NPT" category="npt" isSelected={selectedCategory === 'npt'} />
          <CategoryButton title="NPTF" category="nptf" isSelected={selectedCategory === 'nptf'} />
          <CategoryButton title="BSP" category="bsp" isSelected={selectedCategory === 'bsp'} />
          <CategoryButton title="BSPT" category="bspt" isSelected={selectedCategory === 'bspt'} />
          <CategoryButton title="BSW" category="bsw" isSelected={selectedCategory === 'bsw'} />
          <CategoryButton title="BSF" category="bsf" isSelected={selectedCategory === 'bsf'} />
          <CategoryButton title="PG" category="pg" isSelected={selectedCategory === 'pg'} />
          <CategoryButton title="ACME" category="acme" isSelected={selectedCategory === 'acme'} />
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
        <ScrollView horizontal showsHorizontalScrollIndicator={true}>
          <View style={styles.tableSection}>
            {getHeaderColumns()}
            <FlatList
              data={filteredData}
              renderItem={renderThreadRow}
              keyExtractor={(item, index) => `${selectedCategory}-${index}`}
              style={styles.list}
              showsVerticalScrollIndicator={false}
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
    backgroundColor: '#f0f4f8',
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginRight: 8,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#d1dce5',
    minWidth: 70,
  },
  selectedCategoryButton: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  categoryButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#5a6c7d',
  },
  selectedCategoryButtonText: {
    color: 'white',
  },
  headerRow: {
    flexDirection: 'row',
    paddingVertical: 3,
    backgroundColor: '#e9ecef',
    minWidth: 660,
  },
  headerText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#495057',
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
    width: 70,
    paddingHorizontal: 4,
    justifyContent: 'center',
  },
  dataColumn: {
    width: 65,
    paddingHorizontal: 2,
    justifyContent: 'center',
  },
  sizeText: {
    fontSize: 14,
    textAlign: 'center',
    color: '#333',
    fontWeight: '600',
  },
  dataText: {
    fontSize: 13,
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
});

export default ThreadChartsScreen;