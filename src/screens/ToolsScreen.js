import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Modal,
} from 'react-native';
import { useTheme } from '../contexts/ThemeContext';
import { materials } from '../data/materials';

const ToolsScreen = () => {
  const { theme } = useTheme();
  const [selectedTool, setSelectedTool] = useState('unitConverter');

  // Unit Converter state
  const [unitInput, setUnitInput] = useState('');
  const [unitFrom, setUnitFrom] = useState('inches');
  const [unitTo, setUnitTo] = useState('millimeters');
  const [unitResults, setUnitResults] = useState(null);

  // Decimal/Fraction Converter state
  const [decimalInput, setDecimalInput] = useState('');
  const [fractionNumerator, setFractionNumerator] = useState('');
  const [fractionDenominator, setFractionDenominator] = useState('');
  const [fractionResults, setFractionResults] = useState(null);

  // Material Weight Calculator state
  const [materialCategory, setMaterialCategory] = useState('Carbon Steels');
  const [materialGrade, setMaterialGrade] = useState('1018');
  const [showCategoryPicker, setShowCategoryPicker] = useState(false);
  const [showGradePicker, setShowGradePicker] = useState(false);
  const [shapeType, setShapeType] = useState('round');
  const [dimension1, setDimension1] = useState('1.0'); // diameter for round/hex, width for rect
  const [dimension2, setDimension2] = useState(''); // height for rectangle
  const [length, setLength] = useState('12');
  const [lengthUnit, setLengthUnit] = useState('foot'); // 'foot' or 'inch'
  const [weightResults, setWeightResults] = useState(null);

  // Tolerance Calculator state
  const [nominalSize, setNominalSize] = useState('');
  const [fitType, setFitType] = useState('clearance');
  const [toleranceResults, setToleranceResults] = useState(null);

  // SFM to RPM Calculator state
  const [sfm, setSfm] = useState('');
  const [diameterForRpm, setDiameterForRpm] = useState('');
  const [rpm, setRpm] = useState('');
  const [diameterForSfm, setDiameterForSfm] = useState('');
  const [rpmCalcResults, setRpmCalcResults] = useState(null);
  const [sfmCalcResults, setSfmCalcResults] = useState(null);

  // Drill Point Calculator state
  const [drillPointType, setDrillPointType] = useState('standard');
  const [drillDiameter, setDrillDiameter] = useState('');
  const [pointAngle, setPointAngle] = useState('118');
  const [drillPointResults, setDrillPointResults] = useState(null);

  // Reaming Calculator state
  const [finishDiameter, setFinishDiameter] = useState('');
  const [reamingResults, setReamingResults] = useState(null);

  const convertUnits = () => {
    const value = parseFloat(unitInput);
    if (isNaN(value)) return;

    // Conversion factors to inches (base unit)
    const toInches = {
      inches: 1,
      millimeters: 1 / 25.4,
      centimeters: 1 / 2.54,
      feet: 12,
      meters: 1 / 0.0254
    };

    // Convert input to inches, then to target unit
    const inInches = value * toInches[unitFrom];
    const result = inInches / toInches[unitTo];

    setUnitResults({
      value: result.toFixed(4),
      from: unitFrom,
      to: unitTo
    });
  };

  const decimalToFraction = () => {
    const decimal = parseFloat(decimalInput);
    if (isNaN(decimal)) return;

    // Convert to fraction with common denominators
    const denominators = [2, 4, 8, 16, 32, 64, 128];
    let bestFraction = { numerator: 0, denominator: 1, error: Math.abs(decimal) };

    for (const denom of denominators) {
      const num = Math.round(decimal * denom);
      const error = Math.abs(decimal - num / denom);
      if (error < bestFraction.error) {
        bestFraction = { numerator: num, denominator: denom, error };
      }
    }

    // Simplify fraction
    const gcd = (a, b) => b === 0 ? a : gcd(b, a % b);
    const divisor = gcd(Math.abs(bestFraction.numerator), bestFraction.denominator);
    
    setFractionResults({
      fraction: `${bestFraction.numerator / divisor}/${bestFraction.denominator / divisor}`,
      decimal: (bestFraction.numerator / bestFraction.denominator).toFixed(4),
      error: bestFraction.error.toFixed(6)
    });
  };

  const fractionToDecimal = () => {
    const num = parseFloat(fractionNumerator);
    const denom = parseFloat(fractionDenominator);
    if (isNaN(num) || isNaN(denom) || denom === 0) return;

    const decimal = num / denom;
    setFractionResults({
      decimal: decimal.toFixed(4),
      millimeters: (decimal * 25.4).toFixed(4),
      fraction: `${num}/${denom}`
    });
  };

  const calculateMaterialWeight = () => {
    const len = parseFloat(length);
    const dim1 = parseFloat(dimension1);
    
    if (!length || !dimension1) {
      alert('Please enter both dimension and length');
      return;
    }
    
    if (isNaN(len) || isNaN(dim1) || len <= 0 || dim1 <= 0) {
      alert('Please enter valid positive numbers for dimension and length');
      return;
    }

    // Find material density from materials database
    let density = 0.284; // default to steel
    let materialName = materialGrade;
    
    const category = materials.find(cat => cat.category === materialCategory);
    if (category) {
      density = category.density;
      const found = category.materials.find(m => m.name.toLowerCase() === materialGrade.toLowerCase());
      if (found) {
        materialName = found.name;
      }
    }

    let volume = 0;
    let shapeDescription = '';
    
    // Convert length to inches if it's in feet
    const lengthInInches = lengthUnit === 'foot' ? len * 12 : len;

    if (shapeType === 'round') {
      const radius = dim1 / 2;
      volume = Math.PI * radius * radius * lengthInInches;
      shapeDescription = `${dim1}" diameter round bar`;
    } else if (shapeType === 'hex') {
      // Hex area = (3√3/2) × (across flats)²
      // For a regular hexagon, if 'dim1' is across flats, area = 0.866 × dim1²
      const hexArea = 0.866025 * dim1 * dim1;
      volume = hexArea * lengthInInches;
      shapeDescription = `${dim1}" across flats hex bar`;
    } else if (shapeType === 'square') {
      volume = dim1 * dim1 * lengthInInches;
      shapeDescription = `${dim1}" × ${dim1}" square bar`;
    } else if (shapeType === 'rectangle') {
      const dim2 = parseFloat(dimension2);
      if (isNaN(dim2) || dim2 <= 0) {
        alert('Please enter valid height for rectangle');
        return;
      }
      volume = dim1 * dim2 * lengthInInches;
      shapeDescription = `${dim1}" × ${dim2}" flat bar`;
    }

    const totalWeightLbs = volume * density;
    const weightPerUnit = lengthUnit === 'foot' ? totalWeightLbs / len : totalWeightLbs / len;

    setWeightResults({
      weightLbs: totalWeightLbs.toFixed(3),
      weightKg: (totalWeightLbs * 0.453592).toFixed(3),
      weightPerUnit: weightPerUnit.toFixed(3),
      lengthUnit: lengthUnit,
      volume: volume.toFixed(3),
      density: density.toFixed(3),
      materialName: materialName,
      shapeDescription: shapeDescription
    });
  };

  const calculateTolerance = () => {
    const size = parseFloat(nominalSize);
    if (isNaN(size)) return;

    // Basic hole/shaft tolerances (simplified)
    let holeTolerance = { upper: 0, lower: 0 };
    let shaftTolerance = { upper: 0, lower: 0 };

    if (fitType === 'clearance') {
      holeTolerance = { upper: 0.0015, lower: 0 };
      shaftTolerance = { upper: -0.0005, lower: -0.0020 };
    } else if (fitType === 'transition') {
      holeTolerance = { upper: 0.0010, lower: 0 };
      shaftTolerance = { upper: 0.0005, lower: -0.0005 };
    } else if (fitType === 'interference') {
      holeTolerance = { upper: 0.0010, lower: 0 };
      shaftTolerance = { upper: 0.0015, lower: 0.0005 };
    }

    setToleranceResults({
      holeMax: (size + holeTolerance.upper).toFixed(4),
      holeMin: (size + holeTolerance.lower).toFixed(4),
      shaftMax: (size + shaftTolerance.upper).toFixed(4),
      shaftMin: (size + shaftTolerance.lower).toFixed(4),
      maxClearance: (holeTolerance.upper - shaftTolerance.lower).toFixed(4),
      minClearance: (holeTolerance.lower - shaftTolerance.upper).toFixed(4)
    });
  };

  const calculateRPM = () => {
    const surfaceSpeed = parseFloat(sfm);
    const dia = parseFloat(diameter);
    if (isNaN(surfaceSpeed) || isNaN(dia) || dia === 0) return;

    // RPM = (SFM × 12) / (π × Diameter)
    const calculatedRpm = (surfaceSpeed * 12) / (Math.PI * dia);
    
    setRpmResults({
      rpm: Math.round(calculatedRpm),
      sfm: surfaceSpeed.toFixed(0),
      diameter: dia.toFixed(4)
    });
  };

  const calculateSFM = () => {
    const speed = parseFloat(rpm);
    const dia = parseFloat(diameterForSfm);
    if (isNaN(speed) || isNaN(dia)) return;

    // SFM = (RPM × π × Diameter) / 12
    const calculatedSfm = (speed * Math.PI * dia) / 12;
    
    setSfmCalcResults({
      sfm: Math.round(calculatedSfm),
      rpm: speed.toFixed(0),
      diameter: dia.toFixed(4)
    });
  };

  const clearRPMCalculator = () => {
    setSfm('');
    setDiameterForRpm('');
    setRpmCalcResults(null);
  };

  const clearSFMCalculator = () => {
    setRpm('');
    setDiameterForSfm('');
    setSfmCalcResults(null);
  };

  const calculateDrillPoint = () => {
    const dia = parseFloat(drillDiameter);
    const angle = parseFloat(pointAngle);
    if (isNaN(dia) || isNaN(angle)) return;

    const halfAngle = angle / 2;
    const radians = (halfAngle * Math.PI) / 180;
    const pointHeight = (dia / 2) / Math.tan(radians);
    const webThickness = dia * 0.125;
    const chiselEdge = dia * 0.11;

    setDrillPointResults({
      pointHeight: pointHeight.toFixed(4),
      webThickness: webThickness.toFixed(4),
      chiselEdge: chiselEdge.toFixed(4),
    });
  };

  const calculateReaming = () => {
    const diameter = parseFloat(finishDiameter);
    if (isNaN(diameter)) return;

    const undersize = diameter * 0.004;
    const drillSize = diameter - undersize;
    const feedRate = diameter * 0.002;
    const depthOfCut = undersize / 2;

    setReamingResults({
      drillSize: drillSize.toFixed(4),
      undersize: undersize.toFixed(4),
      feedRate: feedRate.toFixed(4),
      depthOfCut: depthOfCut.toFixed(4),
    });
  };

  const ToolButton = ({ id, label }) => (
    <TouchableOpacity
      style={[
        styles.toolButton,
        { backgroundColor: theme.cardBackground, borderColor: theme.border },
        selectedTool === id && { backgroundColor: theme.primary, borderColor: theme.primary }
      ]}
      onPress={() => setSelectedTool(id)}
    >
      <Text style={[
        styles.toolButtonText,
        { color: theme.textSecondary },
        selectedTool === id && { color: theme.primaryText }
      ]}>
        {label}
      </Text>
    </TouchableOpacity>
  );

  const renderUnitConverter = () => (
    <View style={[styles.calculatorCard, { backgroundColor: theme.cardBackground }]}>
      <Text style={[styles.cardTitle, { color: theme.text }]}>Unit Converter</Text>
      
      <View style={styles.inputGroup}>
        <Text style={[styles.label, { color: theme.textSecondary }]}>Convert From:</Text>
        <View style={styles.buttonGroup}>
          {['inches', 'millimeters', 'centimeters', 'feet', 'meters'].map(unit => (
            <TouchableOpacity
              key={unit}
              style={[
                styles.toggleButton,
                { backgroundColor: theme.inputBackground, borderColor: theme.border },
                unitFrom === unit && { backgroundColor: theme.primary, borderColor: theme.primary }
              ]}
              onPress={() => setUnitFrom(unit)}
            >
              <Text style={[
                styles.toggleButtonText,
                { color: theme.textSecondary },
                unitFrom === unit && { color: theme.primaryText }
              ]}>
                {unit}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.inputGroup}>
        <Text style={[styles.label, { color: theme.textSecondary }]}>Value:</Text>
        <TextInput
          style={[styles.input, { backgroundColor: theme.inputBackground, borderColor: theme.border, color: theme.text }]}
          value={unitInput}
          onChangeText={setUnitInput}
          keyboardType="numeric"
          placeholder="Enter value"
          placeholderTextColor={theme.textSecondary}
        />
      </View>

      <View style={styles.inputGroup}>
        <Text style={[styles.label, { color: theme.textSecondary }]}>Convert To:</Text>
        <View style={styles.buttonGroup}>
          {['inches', 'millimeters', 'centimeters', 'feet', 'meters'].map(unit => (
            <TouchableOpacity
              key={unit}
              style={[
                styles.toggleButton,
                { backgroundColor: theme.inputBackground, borderColor: theme.border },
                unitTo === unit && { backgroundColor: theme.primary, borderColor: theme.primary }
              ]}
              onPress={() => setUnitTo(unit)}
            >
              <Text style={[
                styles.toggleButtonText,
                { color: theme.textSecondary },
                unitTo === unit && { color: theme.primaryText }
              ]}>
                {unit}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <TouchableOpacity
        style={[styles.calculateButton, { backgroundColor: theme.primary }]}
        onPress={convertUnits}
      >
        <Text style={[styles.calculateButtonText, { color: theme.primaryText }]}>Convert</Text>
      </TouchableOpacity>

      {unitResults && (
        <View style={[styles.resultsCard, { backgroundColor: theme.background, borderColor: theme.border }]}>
          <Text style={[styles.resultsTitle, { color: theme.text }]}>Result:</Text>
          <Text style={[styles.resultText, { color: theme.textSecondary, fontSize: 16, fontWeight: '600' }]}>
            {unitInput} {unitResults.from} = {unitResults.value} {unitResults.to}
          </Text>
        </View>
      )}
    </View>
  );

  const renderDecimalFractionConverter = () => (
    <View style={[styles.calculatorCard, { backgroundColor: theme.cardBackground }]}>
      <Text style={[styles.cardTitle, { color: theme.text }]}>Decimal ↔ Fraction Converter</Text>
      
      <Text style={[styles.sectionTitle, { color: theme.text }]}>Decimal to Fraction</Text>
      <View style={styles.inputGroup}>
        <Text style={[styles.label, { color: theme.textSecondary }]}>Decimal:</Text>
        <TextInput
          style={[styles.input, { backgroundColor: theme.inputBackground, borderColor: theme.border, color: theme.text }]}
          value={decimalInput}
          onChangeText={setDecimalInput}
          keyboardType="numeric"
          placeholder="0.375"
          placeholderTextColor={theme.textSecondary}
        />
      </View>
      <TouchableOpacity
        style={[styles.calculateButton, { backgroundColor: theme.primary }]}
        onPress={decimalToFraction}
      >
        <Text style={[styles.calculateButtonText, { color: theme.primaryText }]}>Convert to Fraction</Text>
      </TouchableOpacity>

      {fractionResults && (
        <View style={[styles.resultsCard, { backgroundColor: theme.background, borderColor: theme.border }]}>
          <Text style={[styles.resultsTitle, { color: theme.text }]}>Results:</Text>
          {fractionResults.fraction && (
            <View style={styles.resultRow}>
              <Text style={[styles.resultLabel, { color: theme.textSecondary }]}>Fraction:</Text>
              <Text style={[styles.resultValue, { color: theme.primary, fontSize: 18, fontWeight: 'bold' }]}>
                {fractionResults.fraction}
              </Text>
            </View>
          )}
          {fractionResults.decimal && (
            <View style={styles.resultRow}>
              <Text style={[styles.resultLabel, { color: theme.textSecondary }]}>Decimal:</Text>
              <Text style={[styles.resultValue, { color: theme.text }]}>{fractionResults.decimal}</Text>
            </View>
          )}
          {fractionResults.millimeters && (
            <View style={styles.resultRow}>
              <Text style={[styles.resultLabel, { color: theme.textSecondary }]}>Millimeters:</Text>
              <Text style={[styles.resultValue, { color: theme.text }]}>{fractionResults.millimeters}</Text>
            </View>
          )}
          {fractionResults.error && parseFloat(fractionResults.error) > 0.0001 && (
            <View style={styles.resultRow}>
              <Text style={[styles.resultLabel, { color: theme.textSecondary }]}>Tolerance:</Text>
              <Text style={[styles.resultValue, { color: theme.text }]}>±{fractionResults.error}</Text>
            </View>
          )}
        </View>
      )}
    </View>
  );

  const renderMaterialWeight = () => {
    // Get all unique materials from the database for selection
    const allMaterials = materials.flatMap(category => 
      category.materials.map(m => ({ name: m.name, category: category.category }))
    );

    return (
    <View style={[styles.calculatorCard, { backgroundColor: theme.cardBackground }]}>
      <Text style={[styles.cardTitle, { color: theme.text }]}>Material Weight Calculator</Text>
      
      <View style={styles.inputGroup}>
        <Text style={[styles.label, { color: theme.textSecondary }]}>Select Material Category:</Text>
        <TouchableOpacity
          style={[styles.dropdown, { backgroundColor: theme.inputBackground, borderColor: theme.border }]}
          onPress={() => setShowCategoryPicker(true)}
        >
          <Text style={[styles.dropdownText, { color: theme.text }]}>{materialCategory}</Text>
          <Text style={[styles.dropdownArrow, { color: theme.textSecondary }]}>▼</Text>
        </TouchableOpacity>
      </View>

      <Modal
        visible={showCategoryPicker}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowCategoryPicker(false)}
      >
        <TouchableOpacity 
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setShowCategoryPicker(false)}
        >
          <View style={[styles.pickerModal, { backgroundColor: theme.cardBackground }]}>
            <ScrollView>
              {materials.map((cat, idx) => (
                <TouchableOpacity
                  key={idx}
                  style={[styles.pickerItem, { borderBottomColor: theme.border }]}
                  onPress={() => {
                    setMaterialCategory(cat.category);
                    setShowCategoryPicker(false);
                  }}
                >
                  <Text style={[styles.pickerItemText, { color: theme.text }]}>
                    {cat.category}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </TouchableOpacity>
      </Modal>

      <View style={styles.inputGroup}>
        <Text style={[styles.label, { color: theme.textSecondary }]}>Select Material Grade:</Text>
        <TouchableOpacity
          style={[styles.dropdown, { backgroundColor: theme.inputBackground, borderColor: theme.border }]}
          onPress={() => setShowGradePicker(true)}
        >
          <Text style={[styles.dropdownText, { color: theme.text }]}>{materialGrade}</Text>
          <Text style={[styles.dropdownArrow, { color: theme.textSecondary }]}>▼</Text>
        </TouchableOpacity>
      </View>

      <Modal
        visible={showGradePicker}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowGradePicker(false)}
      >
        <TouchableOpacity 
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setShowGradePicker(false)}
        >
          <View style={[styles.pickerModal, { backgroundColor: theme.cardBackground }]}>
            <ScrollView>
              {materials.find(cat => cat.category === materialCategory)?.materials.map((mat, idx) => (
                <TouchableOpacity
                  key={idx}
                  style={[styles.pickerItem, { borderBottomColor: theme.border }]}
                  onPress={() => {
                    setMaterialGrade(mat.name);
                    setShowGradePicker(false);
                  }}
                >
                  <Text style={[styles.pickerItemText, { color: theme.text }]}>
                    {mat.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </TouchableOpacity>
      </Modal>

      <View style={styles.inputGroup}>
        <Text style={[styles.label, { color: theme.textSecondary }]}>Select Shape:</Text>
        <View style={styles.buttonGroup}>
          {['round', 'hex', 'square', 'rectangle'].map(shape => (
            <TouchableOpacity
              key={shape}
              style={[
                styles.toggleButton,
                { backgroundColor: theme.inputBackground, borderColor: theme.border },
                shapeType === shape && { backgroundColor: theme.primary, borderColor: theme.primary }
              ]}
              onPress={() => setShapeType(shape)}
            >
              <Text style={[
                styles.toggleButtonText,
                { color: theme.textSecondary },
                shapeType === shape && { color: theme.primaryText }
              ]}>
                {shape}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.inputGroup}>
        <Text style={[styles.label, { color: theme.textSecondary }]}>Enter Diameter (in):</Text>
        <TextInput
          style={[styles.input, { backgroundColor: theme.inputBackground, borderColor: theme.border, color: theme.text }]}
          value={dimension1}
          onChangeText={setDimension1}
          keyboardType="numeric"
          placeholder="Enter Diameter"
          placeholderTextColor={theme.textSecondary}
          selectTextOnFocus={true}
        />
      </View>

      {shapeType === 'rectangle' && (
        <View style={styles.inputGroup}>
          <Text style={[styles.label, { color: theme.textSecondary }]}>Height (in):</Text>
          <TextInput
            style={[styles.input, { backgroundColor: theme.inputBackground, borderColor: theme.border, color: theme.text }]}
            value={dimension2}
            onChangeText={setDimension2}
            keyboardType="numeric"
            placeholder="e.g., 0.5"
            placeholderTextColor={theme.textSecondary}
            selectTextOnFocus={true}
          />
        </View>
      )}

      <View style={styles.inputGroup}>
        <Text style={[styles.label, { color: theme.textSecondary }]}>Enter Length:</Text>
        <View style={{ flexDirection: 'row', gap: 8 }}>
          <TextInput
            style={[styles.input, { backgroundColor: theme.inputBackground, borderColor: theme.border, color: theme.text, flex: 1 }]}
            value={length}
            onChangeText={setLength}
            keyboardType="numeric"
            placeholder="Enter Length"
            placeholderTextColor={theme.textSecondary}
            selectTextOnFocus={true}
          />
          <View style={styles.buttonGroup}>
            {['inch', 'foot'].map(unit => (
              <TouchableOpacity
                key={unit}
                style={[
                  styles.toggleButton,
                  { backgroundColor: theme.inputBackground, borderColor: theme.border },
                  lengthUnit === unit && { backgroundColor: theme.primary, borderColor: theme.primary }
                ]}
                onPress={() => setLengthUnit(unit)}
              >
                <Text style={[
                  styles.toggleButtonText,
                  { color: theme.textSecondary },
                  lengthUnit === unit && { color: theme.primaryText }
                ]}>
                  {unit}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </View>

      <TouchableOpacity
        style={[styles.calculateButton, { backgroundColor: theme.primary }]}
        onPress={calculateMaterialWeight}
      >
        <Text style={[styles.calculateButtonText, { color: theme.primaryText }]}>Calculate Weight</Text>
      </TouchableOpacity>

      {weightResults && (
        <View style={[styles.resultsCard, { backgroundColor: theme.background, borderColor: theme.border }]}>
          <Text style={[styles.resultsTitle, { color: theme.text }]}>Results:</Text>
          <Text style={[styles.resultText, { color: theme.textSecondary, fontStyle: 'italic', marginBottom: 8 }]}>
            {weightResults.shapeDescription}
          </Text>
          <Text style={[styles.resultText, { color: theme.textSecondary }]}>
            Material: {weightResults.materialName} (density: {weightResults.density} lb/in³)
          </Text>
          <Text style={[styles.resultText, { color: theme.text, fontSize: 18, fontWeight: 'bold', marginVertical: 8 }]}>
            {weightResults.weightPerUnit} lbs per {weightResults.lengthUnit}
          </Text>
          <Text style={[styles.resultText, { color: theme.textSecondary }]}>
            Total weight: {weightResults.weightLbs} lbs ({weightResults.weightKg} kg)
          </Text>
          <Text style={[styles.resultText, { color: theme.textSecondary }]}>
            Volume: {weightResults.volume} in³
          </Text>
        </View>
      )}
    </View>
  );};

  const renderToleranceCalculator = () => (
    <View style={[styles.calculatorCard, { backgroundColor: theme.cardBackground }]}>
      <Text style={[styles.cardTitle, { color: theme.text }]}>Tolerance Calculator</Text>
      
      <View style={styles.inputGroup}>
        <Text style={[styles.label, { color: theme.textSecondary }]}>Fit Type:</Text>
        <View style={styles.buttonGroup}>
          {['clearance', 'transition', 'interference'].map(fit => (
            <TouchableOpacity
              key={fit}
              style={[
                styles.toggleButton,
                { backgroundColor: theme.inputBackground, borderColor: theme.border },
                fitType === fit && { backgroundColor: theme.primary, borderColor: theme.primary }
              ]}
              onPress={() => setFitType(fit)}
            >
              <Text style={[
                styles.toggleButtonText,
                { color: theme.textSecondary },
                fitType === fit && { color: theme.primaryText }
              ]}>
                {fit}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.inputGroup}>
        <Text style={[styles.label, { color: theme.textSecondary }]}>Nominal Size (in):</Text>
        <TextInput
          style={[styles.input, { backgroundColor: theme.inputBackground, borderColor: theme.border, color: theme.text }]}
          value={nominalSize}
          onChangeText={setNominalSize}
          keyboardType="numeric"
          placeholder="1.000"
          placeholderTextColor={theme.textSecondary}
        />
      </View>

      <TouchableOpacity
        style={[styles.calculateButton, { backgroundColor: theme.primary }]}
        onPress={calculateTolerance}
      >
        <Text style={[styles.calculateButtonText, { color: theme.primaryText }]}>Calculate Tolerances</Text>
      </TouchableOpacity>

      {toleranceResults && (
        <View style={[styles.resultsCard, { backgroundColor: theme.background, borderColor: theme.border }]}>
          <Text style={[styles.resultsTitle, { color: theme.text }]}>Hole Tolerances:</Text>
          <Text style={[styles.resultText, { color: theme.textSecondary }]}>
            Max: {toleranceResults.holeMax}"
          </Text>
          <Text style={[styles.resultText, { color: theme.textSecondary }]}>
            Min: {toleranceResults.holeMin}"
          </Text>
          
          <Text style={[styles.resultsTitle, { color: theme.text, marginTop: 12 }]}>Shaft Tolerances:</Text>
          <Text style={[styles.resultText, { color: theme.textSecondary }]}>
            Max: {toleranceResults.shaftMax}"
          </Text>
          <Text style={[styles.resultText, { color: theme.textSecondary }]}>
            Min: {toleranceResults.shaftMin}"
          </Text>
          
          <Text style={[styles.resultsTitle, { color: theme.text, marginTop: 12 }]}>Clearance/Interference:</Text>
          <Text style={[styles.resultText, { color: theme.textSecondary }]}>
            Max: {toleranceResults.maxClearance}"
          </Text>
          <Text style={[styles.resultText, { color: theme.textSecondary }]}>
            Min: {toleranceResults.minClearance}"
          </Text>
        </View>
      )}
    </View>
  );

  const renderRPMCalculator = () => (
    <View style={[styles.calculatorCard, { backgroundColor: theme.cardBackground }]}>
      <Text style={[styles.cardTitle, { color: theme.text }]}>SFM ↔ RPM Calculator</Text>
      
      <Text style={[styles.calculatorSubtitle, { color: theme.text }]}>Calculate RPM from SFM</Text>
      <Text style={[styles.helperText, { color: theme.textSecondary }]}>Find spindle speed (RPM) needed for a given surface speed</Text>
      <View style={styles.inputGroup}>
        <Text style={[styles.label, { color: theme.textSecondary }]}>Surface Speed (SFM):</Text>
        <TextInput
          style={[styles.input, { backgroundColor: theme.inputBackground, borderColor: theme.border, color: theme.text }]}
          value={sfm}
          onChangeText={setSfm}
          keyboardType="numeric"
          placeholder="Enter SFM"
          placeholderTextColor={theme.textSecondary}
        />
      </View>
      <View style={styles.inputGroup}>
        <Text style={[styles.label, { color: theme.textSecondary }]}>Tool Diameter (in):</Text>
        <TextInput
          style={[styles.input, { backgroundColor: theme.inputBackground, borderColor: theme.border, color: theme.text }]}
          value={diameterForRpm}
          onChangeText={setDiameterForRpm}
          keyboardType="numeric"
          placeholder="Enter Diameter"
          placeholderTextColor={theme.textSecondary}
        />
      </View>
      <View style={styles.buttonRow}>
        <TouchableOpacity
          style={[styles.calculateButton, { backgroundColor: theme.primary, flex: 1, marginRight: 8 }]}
          onPress={calculateRPM}
        >
          <Text style={[styles.calculateButtonText, { color: theme.primaryText }]}>Calculate RPM</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.clearButton, { backgroundColor: theme.border, flex: 1 }]}
          onPress={clearRPMCalculator}
        >
          <Text style={[styles.clearButtonText, { color: theme.text }]}>Clear</Text>
        </TouchableOpacity>
      </View>

      {rpmCalcResults && (
        <View style={[styles.resultsCard, { backgroundColor: theme.background, borderColor: theme.border }]}>
          <Text style={[styles.resultsTitle, { color: theme.text }]}>Result:</Text>
          <Text style={[styles.resultText, { color: theme.textSecondary, fontSize: 18, fontWeight: '600' }]}>
            RPM: {rpmCalcResults.rpm}
          </Text>
        </View>
      )}

      <View style={[styles.calculatorDivider, { borderBottomColor: theme.border }]} />

      <Text style={[styles.calculatorSubtitle, { color: theme.text }]}>Calculate SFM from RPM</Text>
      <Text style={[styles.helperText, { color: theme.textSecondary }]}>Find surface speed (SFM) from a given spindle speed</Text>
      <View style={styles.inputGroup}>
        <Text style={[styles.label, { color: theme.textSecondary }]}>Spindle Speed (RPM):</Text>
        <TextInput
          style={[styles.input, { backgroundColor: theme.inputBackground, borderColor: theme.border, color: theme.text }]}
          value={rpm}
          onChangeText={setRpm}
          keyboardType="numeric"
          placeholder="Enter RPM"
          placeholderTextColor={theme.textSecondary}
        />
      </View>
      <View style={styles.inputGroup}>
        <Text style={[styles.label, { color: theme.textSecondary }]}>Tool Diameter (in):</Text>
        <TextInput
          style={[styles.input, { backgroundColor: theme.inputBackground, borderColor: theme.border, color: theme.text }]}
          value={diameterForSfm}
          onChangeText={setDiameterForSfm}
          keyboardType="numeric"
          placeholder="Enter Diameter"
          placeholderTextColor={theme.textSecondary}
        />
      </View>
      <View style={styles.buttonRow}>
        <TouchableOpacity
          style={[styles.calculateButton, { backgroundColor: theme.primary, flex: 1, marginRight: 8 }]}
          onPress={calculateSFM}
        >
          <Text style={[styles.calculateButtonText, { color: theme.primaryText }]}>Calculate SFM</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.clearButton, { backgroundColor: theme.border, flex: 1 }]}
          onPress={clearSFMCalculator}
        >
          <Text style={[styles.clearButtonText, { color: theme.text }]}>Clear</Text>
        </TouchableOpacity>
      </View>

      {sfmCalcResults && (
        <View style={[styles.resultsCard, { backgroundColor: theme.background, borderColor: theme.border }]}>
          <Text style={[styles.resultsTitle, { color: theme.text }]}>Result:</Text>
          <Text style={[styles.resultText, { color: theme.textSecondary, fontSize: 18, fontWeight: '600' }]}>
            SFM: {sfmCalcResults.sfm}
          </Text>
        </View>
      )}
    </View>
  );

  const renderDrillPoint = () => (
    <View style={[styles.calculatorCard, { backgroundColor: theme.cardBackground }]}>
      <Text style={[styles.cardTitle, { color: theme.text }]}>Drill Point Calculator</Text>
      
      <View style={styles.inputGroup}>
        <Text style={[styles.label, { color: theme.textSecondary }]}>Drill Diameter (in):</Text>
        <TextInput
          style={[styles.input, { backgroundColor: theme.inputBackground, borderColor: theme.border, color: theme.text }]}
          value={drillDiameter}
          onChangeText={setDrillDiameter}
          keyboardType="numeric"
          placeholder="0.500"
          placeholderTextColor={theme.textSecondary}
        />
      </View>

      <View style={styles.inputGroup}>
        <Text style={[styles.label, { color: theme.textSecondary }]}>Point Angle (degrees):</Text>
        <TextInput
          style={[styles.input, { backgroundColor: theme.inputBackground, borderColor: theme.border, color: theme.text }]}
          value={pointAngle}
          onChangeText={setPointAngle}
          keyboardType="numeric"
          placeholder="118"
          placeholderTextColor={theme.textSecondary}
        />
      </View>

      <TouchableOpacity
        style={[styles.calculateButton, { backgroundColor: theme.primary }]}
        onPress={calculateDrillPoint}
      >
        <Text style={[styles.calculateButtonText, { color: theme.primaryText }]}>Calculate</Text>
      </TouchableOpacity>

      {drillPointResults && (
        <View style={[styles.resultsCard, { backgroundColor: theme.background, borderColor: theme.border }]}>
          <Text style={[styles.resultsTitle, { color: theme.text }]}>Results:</Text>
          <Text style={[styles.resultText, { color: theme.textSecondary }]}>
            Point Height: {drillPointResults.pointHeight}"
          </Text>
          <Text style={[styles.resultText, { color: theme.textSecondary }]}>
            Web Thickness: {drillPointResults.webThickness}"
          </Text>
          <Text style={[styles.resultText, { color: theme.textSecondary }]}>
            Chisel Edge: {drillPointResults.chiselEdge}"
          </Text>
        </View>
      )}
    </View>
  );

  const renderReaming = () => (
    <View style={[styles.calculatorCard, { backgroundColor: theme.cardBackground }]}>
      <Text style={[styles.cardTitle, { color: theme.text }]}>Reaming Calculator</Text>
      
      <View style={styles.inputGroup}>
        <Text style={[styles.label, { color: theme.textSecondary }]}>Finish Diameter (in):</Text>
        <TextInput
          style={[styles.input, { backgroundColor: theme.inputBackground, borderColor: theme.border, color: theme.text }]}
          value={finishDiameter}
          onChangeText={setFinishDiameter}
          keyboardType="numeric"
          placeholder="0.500"
          placeholderTextColor={theme.textSecondary}
        />
      </View>

      <TouchableOpacity
        style={[styles.calculateButton, { backgroundColor: theme.primary }]}
        onPress={calculateReaming}
      >
        <Text style={[styles.calculateButtonText, { color: theme.primaryText }]}>Calculate</Text>
      </TouchableOpacity>

      {reamingResults && (
        <View style={[styles.resultsCard, { backgroundColor: theme.background, borderColor: theme.border }]}>
          <Text style={[styles.resultsTitle, { color: theme.text }]}>Results:</Text>
          <Text style={[styles.resultText, { color: theme.textSecondary }]}>
            Drill Size: {reamingResults.drillSize}" (leave {reamingResults.undersize}" for reaming)
          </Text>
          <Text style={[styles.resultText, { color: theme.textSecondary }]}>
            Feed Rate: {reamingResults.feedRate}" per rev (recommended)
          </Text>
          <Text style={[styles.resultText, { color: theme.textSecondary }]}>
            Depth of Cut: {reamingResults.depthOfCut}" per side
          </Text>
        </View>
      )}
    </View>
  );

  const renderContent = () => {
    switch (selectedTool) {
      case 'unitConverter':
        return renderUnitConverter();
      case 'fractionConverter':
        return renderDecimalFractionConverter();
      case 'materialWeight':
        return renderMaterialWeight();
      case 'tolerance':
        return renderToleranceCalculator();
      case 'rpmCalculator':
        return renderRPMCalculator();
      case 'drillPoint':
        return renderDrillPoint();
      case 'reaming':
        return renderReaming();
      default:
        return renderUnitConverter();
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={[styles.header, { backgroundColor: theme.headerBackground }]}>
        <Text style={[styles.headerTitle, { color: theme.text }]}>Shop-Pro Tools</Text>
        <Text style={[styles.headerSubtitle, { color: theme.textSecondary }]}>
          Converters and calculators for the shop
        </Text>
      </View>

      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false} 
        style={styles.toolsScroll}
        decelerationRate="fast"
        scrollEventThrottle={16}
        nestedScrollEnabled={true}
      >
        <View style={styles.toolsContainer}>
          <ToolButton id="unitConverter" label="Unit Converter" />
          <ToolButton id="fractionConverter" label="Decimal/Fraction" />
          <ToolButton id="materialWeight" label="Material Weight" />
          <ToolButton id="tolerance" label="Tolerance Calc" />
          <ToolButton id="rpmCalculator" label="SFM/RPM" />
          <ToolButton id="drillPoint" label="Drill Point" />
          <ToolButton id="reaming" label="Reaming" />
        </View>
      </ScrollView>

      <ScrollView 
        style={styles.content}
        contentContainerStyle={styles.contentContainer}
        decelerationRate="fast"
        scrollEventThrottle={16}
        nestedScrollEnabled={true}
      >
        {renderContent()}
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
    paddingTop: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#e1e5e9',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
  },
  toolsScroll: {
    maxHeight: 60,
    borderBottomWidth: 1,
    borderBottomColor: '#e1e5e9',
  },
  toolsContainer: {
    flexDirection: 'row',
    padding: 8,
    gap: 8,
  },
  toolButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    borderWidth: 1,
    minWidth: 120,
    alignItems: 'center',
  },
  toolButtonText: {
    fontSize: 13,
    fontWeight: '600',
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 16,
  },
  calculatorCard: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
  },
  calculatorSubtitle: {
    fontSize: 18,
    fontWeight: '700',
    marginTop: 16,
    marginBottom: 4,
  },
  helperText: {
    fontSize: 13,
    fontStyle: 'italic',
    marginBottom: 12,
  },
  calculatorDivider: {
    borderBottomWidth: 2,
    marginVertical: 24,
  },
  inputGroup: {
    marginBottom: 12,
  },
  label: {
    fontSize: 14,
    marginBottom: 6,
    fontWeight: '500',
  },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  rowInputs: {
    flexDirection: 'row',
  },
  buttonGroup: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  toggleButton: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
    borderWidth: 1,
  },
  toggleButtonText: {
    fontSize: 12,
    fontWeight: '500',
    textTransform: 'capitalize',
  },
  calculateButton: {
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
  },
  calculateButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  buttonRow: {
    flexDirection: 'row',
    marginTop: 8,
  },
  clearButton: {
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ccc',
  },
  clearButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  resultsCard: {
    marginTop: 16,
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
  },
  resultsTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
  },
  resultText: {
    fontSize: 14,
    marginBottom: 4,
  },
  resultRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  resultLabel: {
    fontSize: 14,
    fontWeight: '500',
  },
  resultValue: {
    fontSize: 16,
    fontWeight: '600',
  },
  inputRow: {
    marginBottom: 12,
  },
  dropdown: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
  },
  dropdownText: {
    fontSize: 16,
  },
  dropdownArrow: {
    fontSize: 12,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  pickerModal: {
    width: '80%',
    maxHeight: '60%',
    borderRadius: 12,
    overflow: 'hidden',
  },
  pickerItem: {
    padding: 16,
    borderBottomWidth: 1,
  },
  pickerItemText: {
    fontSize: 16,
  },
});

export default ToolsScreen;
