import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';

const CustomThreadScreen = () => {
  const { theme } = useTheme();
  const [threadType, setThreadType] = useState('unified');
  const [customMajorDiameter, setCustomMajorDiameter] = useState('');
  const [customTPI, setCustomTPI] = useState('');
  const [customPitch, setCustomPitch] = useState('');
  const [calculatedResults, setCalculatedResults] = useState(null);

  const calculateCustomThread = () => {
    if (threadType === 'metric') {
      const majorDia = parseFloat(customMajorDiameter);
      const pitch = parseFloat(customPitch);
      
      if (isNaN(majorDia) || isNaN(pitch)) {
        alert('Please enter valid numbers');
        return;
      }

      const H = 0.866025 * pitch;
      const pitchDia = majorDia - 0.649519 * pitch;
      const minorDia = majorDia - 1.226869 * pitch;
      const threadDepth = 0.613281 * pitch;
      const blankDiaCut = majorDia;
      const blankDiaRolled = pitchDia;

      setCalculatedResults({
        threadSize: `M${majorDia}x${pitch}`,
        majorDiameter: majorDia.toFixed(4),
        majorDiameterInch: (majorDia / 25.4).toFixed(4),
        pitchDiameter: pitchDia.toFixed(4),
        pitchDiameterInch: (pitchDia / 25.4).toFixed(4),
        minorDiameter: minorDia.toFixed(4),
        minorDiameterInch: (minorDia / 25.4).toFixed(4),
        threadDepth: threadDepth.toFixed(4),
        threadDepthInch: (threadDepth / 25.4).toFixed(4),
        blankDiaCut: blankDiaCut.toFixed(4),
        blankDiaCutInch: (blankDiaCut / 25.4).toFixed(4),
        blankDiaRolled: blankDiaRolled.toFixed(4),
        blankDiaRolledInch: (blankDiaRolled / 25.4).toFixed(4),
      });
    } else {
      const majorDia = parseFloat(customMajorDiameter);
      const tpi = parseFloat(customTPI);
      
      if (isNaN(majorDia) || isNaN(tpi)) {
        alert('Please enter valid numbers');
        return;
      }

      const pitch = 1 / tpi;
      const H = 0.866025 * pitch;
      const pitchDia = majorDia - 0.649519 * pitch;
      const minorDia = majorDia - 1.082532 * pitch;
      const threadDepth = 0.541266 * pitch;
      const blankDiaCut = majorDia;
      const blankDiaRolled = pitchDia;

      setCalculatedResults({
        threadSize: `${majorDia}"-${tpi}`,
        majorDiameter: majorDia.toFixed(4),
        majorDiameterMM: (majorDia * 25.4).toFixed(3),
        pitchDiameter: pitchDia.toFixed(4),
        pitchDiameterMM: (pitchDia * 25.4).toFixed(3),
        minorDiameter: minorDia.toFixed(4),
        minorDiameterMM: (minorDia * 25.4).toFixed(3),
        threadDepth: threadDepth.toFixed(4),
        threadDepthMM: (threadDepth * 25.4).toFixed(3),
        blankDiaCut: blankDiaCut.toFixed(4),
        blankDiaCutMM: (blankDiaCut * 25.4).toFixed(3),
        blankDiaRolled: blankDiaRolled.toFixed(4),
        blankDiaRolledMM: (blankDiaRolled * 25.4).toFixed(3),
      });
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <ScrollView 
        style={styles.scrollView}
        decelerationRate="fast"
        scrollEventThrottle={16}
        nestedScrollEnabled={true}
      >
        <View style={[styles.header, { backgroundColor: theme.headerBackground }]}>
          <Text style={[styles.headerTitle, { color: theme.text }]}>Custom Thread Calculator</Text>
          <Text style={[styles.headerSubtitle, { color: theme.textSecondary }]}>Calculate thread specifications for custom sizes</Text>
        </View>

        <View style={styles.threadTypeSelector}>
          <TouchableOpacity 
            style={[
              styles.typeButton,
              { backgroundColor: theme.cardBackground, borderColor: theme.border },
              threadType === 'unified' && { backgroundColor: theme.primary, borderColor: theme.primary }
            ]}
            onPress={() => setThreadType('unified')}
          >
            <Text style={[
              styles.typeButtonText,
              { color: theme.textSecondary },
              threadType === 'unified' && { color: theme.primaryText }
            ]}>
              UNC/UNF
            </Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[
              styles.typeButton,
              { backgroundColor: theme.cardBackground, borderColor: theme.border },
              threadType === 'metric' && { backgroundColor: theme.primary, borderColor: theme.primary }
            ]}
            onPress={() => setThreadType('metric')}
          >
            <Text style={[
              styles.typeButtonText,
              { color: theme.textSecondary },
              threadType === 'metric' && { color: theme.primaryText }
            ]}>
              Metric
            </Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[
              styles.typeButton,
              { backgroundColor: theme.cardBackground, borderColor: theme.border },
              threadType === 'npt' && { backgroundColor: theme.primary, borderColor: theme.primary }
            ]}
            onPress={() => setThreadType('npt')}
          >
            <Text style={[
              styles.typeButtonText,
              { color: theme.textSecondary },
              threadType === 'npt' && { color: theme.primaryText }
            ]}>
              NPT/NPTF
            </Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[
              styles.typeButton,
              { backgroundColor: theme.cardBackground, borderColor: theme.border },
              threadType === 'bsp' && { backgroundColor: theme.primary, borderColor: theme.primary }
            ]}
            onPress={() => setThreadType('bsp')}
          >
            <Text style={[
              styles.typeButtonText,
              { color: theme.textSecondary },
              threadType === 'bsp' && { color: theme.primaryText }
            ]}>
              BSP/BSPT
            </Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.typeButton, threadType === 'bsw' && styles.typeButtonActive]}
            onPress={() => setThreadType('bsw')}
          >
            <Text style={[styles.typeButtonText, threadType === 'bsw' && styles.typeButtonTextActive]}>
              BSW/BSF
            </Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.typeButton, threadType === 'acme' && styles.typeButtonActive]}
            onPress={() => setThreadType('acme')}
          >
            <Text style={[styles.typeButtonText, threadType === 'acme' && styles.typeButtonTextActive]}>
              ACME
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.inputSection}>
          <Text style={styles.sectionTitle}>Input Parameters</Text>
          {(threadType === 'unified' || threadType === 'npt' || threadType === 'bsp' || threadType === 'bsw' || threadType === 'acme') ? (
            <>
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Major Diameter (inches)</Text>
                <TextInput
                  style={styles.input}
                  placeholder="e.g., 0.25"
                  keyboardType="decimal-pad"
                  value={customMajorDiameter}
                  onChangeText={setCustomMajorDiameter}
                />
              </View>
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>TPI (threads per inch)</Text>
                <TextInput
                  style={styles.input}
                  placeholder="e.g., 24"
                  keyboardType="decimal-pad"
                  value={customTPI}
                  onChangeText={setCustomTPI}
                />
              </View>
            </>
          ) : (
            <>
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Major Diameter (mm)</Text>
                <TextInput
                  style={styles.input}
                  placeholder="e.g., 6"
                  keyboardType="decimal-pad"
                  value={customMajorDiameter}
                  onChangeText={setCustomMajorDiameter}
                />
              </View>
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Pitch (mm)</Text>
                <TextInput
                  style={styles.input}
                  placeholder="e.g., 1.0"
                  keyboardType="decimal-pad"
                  value={customPitch}
                  onChangeText={setCustomPitch}
                />
              </View>
            </>
          )}

          <TouchableOpacity style={styles.calculateButton} onPress={calculateCustomThread}>
            <Text style={styles.calculateButtonText}>Calculate Thread Specifications</Text>
          </TouchableOpacity>
        </View>

        {calculatedResults && (
          <View style={styles.resultsSection}>
            <Text style={styles.sectionTitle}>Results: {calculatedResults.threadSize}</Text>
            
            <View style={styles.resultsCard}>
              <Text style={styles.cardTitle}>Thread Specifications</Text>
              
              <View style={styles.resultRow}>
                <Text style={styles.resultLabel}>Major Ø:</Text>
                <Text style={styles.resultValue}>
                  {calculatedResults.majorDiameter}{threadType === 'metric' ? 'mm' : '"'}
                  {calculatedResults.majorDiameterMM && ` (${calculatedResults.majorDiameterMM}mm)`}
                  {calculatedResults.majorDiameterInch && ` (${calculatedResults.majorDiameterInch}")`}
                </Text>
              </View>
              
              <View style={styles.resultRow}>
                <Text style={styles.resultLabel}>Pitch Ø:</Text>
                <Text style={styles.resultValue}>
                  {calculatedResults.pitchDiameter}{threadType === 'metric' ? 'mm' : '"'}
                  {calculatedResults.pitchDiameterMM && ` (${calculatedResults.pitchDiameterMM}mm)`}
                  {calculatedResults.pitchDiameterInch && ` (${calculatedResults.pitchDiameterInch}")`}
                </Text>
              </View>
              
              <View style={styles.resultRow}>
                <Text style={styles.resultLabel}>Minor Ø:</Text>
                <Text style={styles.resultValue}>
                  {calculatedResults.minorDiameter}{threadType === 'metric' ? 'mm' : '"'}
                  {calculatedResults.minorDiameterMM && ` (${calculatedResults.minorDiameterMM}mm)`}
                  {calculatedResults.minorDiameterInch && ` (${calculatedResults.minorDiameterInch}")`}
                </Text>
              </View>
              
              <View style={styles.resultRow}>
                <Text style={styles.resultLabel}>Thread Depth:</Text>
                <Text style={styles.resultValue}>
                  {calculatedResults.threadDepth}{threadType === 'metric' ? 'mm' : '"'}
                  {calculatedResults.threadDepthMM && ` (${calculatedResults.threadDepthMM}mm)`}
                  {calculatedResults.threadDepthInch && ` (${calculatedResults.threadDepthInch}")`}
                </Text>
              </View>
            </View>

            <View style={styles.resultsCard}>
              <Text style={styles.cardTitle}>Drill Sizes</Text>
              
              <View style={styles.resultRow}>
                <Text style={styles.resultLabel}>Tap Drill:</Text>
                <Text style={styles.resultValue}>
                  {calculatedResults.minorDiameter}{threadType === 'metric' ? 'mm' : '"'}
                  {calculatedResults.minorDiameterMM && ` (${calculatedResults.minorDiameterMM}mm)`}
                  {calculatedResults.minorDiameterInch && ` (${calculatedResults.minorDiameterInch}")`}
                </Text>
              </View>
              
              <View style={styles.resultRow}>
                <Text style={styles.resultLabel}>Roll Tap Drill:</Text>
                <Text style={styles.resultValue}>
                  {calculatedResults.pitchDiameter}{threadType === 'metric' ? 'mm' : '"'}
                  {calculatedResults.pitchDiameterMM && ` (${calculatedResults.pitchDiameterMM}mm)`}
                  {calculatedResults.pitchDiameterInch && ` (${calculatedResults.pitchDiameterInch}")`}
                </Text>
              </View>
            </View>

            <View style={styles.resultsCard}>
              <Text style={styles.cardTitle}>Blank Diameters</Text>
              
              <View style={styles.resultRow}>
                <Text style={styles.resultLabel}>Blank Ø (Cut):</Text>
                <Text style={styles.resultValue}>
                  {calculatedResults.blankDiaCut}{threadType === 'metric' ? 'mm' : '"'}
                  {calculatedResults.blankDiaCutMM && ` (${calculatedResults.blankDiaCutMM}mm)`}
                  {calculatedResults.blankDiaCutInch && ` (${calculatedResults.blankDiaCutInch}")`}
                </Text>
              </View>
              
              <View style={styles.resultRow}>
                <Text style={styles.resultLabel}>Blank Ø (Rolled):</Text>
                <Text style={styles.resultValue}>
                  {calculatedResults.blankDiaRolled}{threadType === 'metric' ? 'mm' : '"'}
                  {calculatedResults.blankDiaRolledMM && ` (${calculatedResults.blankDiaRolledMM}mm)`}
                  {calculatedResults.blankDiaRolledInch && ` (${calculatedResults.blankDiaRolledInch}")`}
                </Text>
              </View>
            </View>
          </View>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    backgroundColor: '#007AFF',
    padding: 20,
    paddingTop: 10,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.9)',
  },
  threadTypeSelector: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 16,
    gap: 8,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#e1e5e9',
  },
  typeButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: '#f1f3f5',
    borderWidth: 1,
    borderColor: '#dee2e6',
  },
  typeButtonActive: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  typeButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#495057',
  },
  typeButtonTextActive: {
    color: 'white',
  },
  inputSection: {
    backgroundColor: 'white',
    margin: 16,
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#212529',
    marginBottom: 16,
  },
  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#495057',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    padding: 14,
    fontSize: 18,
    borderWidth: 1,
    borderColor: '#dee2e6',
  },
  calculateButton: {
    backgroundColor: '#28a745',
    borderRadius: 10,
    padding: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  calculateButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  resultsSection: {
    padding: 16,
    paddingTop: 0,
  },
  resultsCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#007AFF',
    marginBottom: 12,
    paddingBottom: 8,
    borderBottomWidth: 2,
    borderBottomColor: '#007AFF',
  },
  resultRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
    alignItems: 'flex-start',
  },
  resultLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#495057',
    flex: 1,
  },
  resultValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1971c2',
    flex: 2,
    textAlign: 'right',
  },
});

export default CustomThreadScreen;
