import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { useTheme } from '../contexts/ThemeContext';

const CalculationsScreen = () => {
  const { theme } = useTheme();

  // Triangle state
  const [triangleType, setTriangleType] = useState('right');
  const [sideA, setSideA] = useState('');
  const [sideB, setSideB] = useState('');
  const [sideC, setSideC] = useState('');
  const [angleA, setAngleA] = useState('');
  const [angleB, setAngleB] = useState('');
  const [angleC, setAngleC] = useState('');
  const [triangleResults, setTriangleResults] = useState(null);

  // Right Triangle Quick Solve state
  const [rtAdjacent, setRtAdjacent] = useState('');
  const [rtOpposite, setRtOpposite] = useState('');
  const [rtHypotenuse, setRtHypotenuse] = useState('');
  const [rtAngle, setRtAngle] = useState('');
  const [rtResults, setRtResults] = useState(null);

  // Angle Conversion state
  const [degrees, setDegrees] = useState('');
  const [radians, setRadians] = useState('');
  const [angleConvResults, setAngleConvResults] = useState(null);

  // Circle Calculator state
  const [circleRadius, setCircleRadius] = useState('');
  const [circleDiameter, setCircleDiameter] = useState('');
  const [circleResults, setCircleResults] = useState(null);

  // Trig Values state
  const [trigAngle, setTrigAngle] = useState('');
  const [trigResults, setTrigResults] = useState(null);

  // Scientific Calculator state
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState(null);
  const [operation, setOperation] = useState(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);

  const calculateTriangle = () => {
    // Parse inputs
    const a = sideA ? parseFloat(sideA) : null;
    const b = sideB ? parseFloat(sideB) : null;
    const c = sideC ? parseFloat(sideC) : null;
    const A = angleA ? parseFloat(angleA) : null;
    const B = angleB ? parseFloat(angleB) : null;
    const C = angleC ? parseFloat(angleC) : null;

    // Count inputs
    const sides = [a, b, c].filter(x => x !== null).length;
    const angles = [A, B, C].filter(x => x !== null).length;

    // Validation
    if (sides === 0) {
      alert('Please enter at least one side length');
      return;
    }
    if (angles === 3 && sides === 0) {
      alert('Cannot solve with only angles. Need at least one side length.');
      return;
    }
    if (A && (A <= 0 || A >= 180)) {
      alert('Angle A must be between 0° and 180°');
      return;
    }
    if (B && (B <= 0 || B >= 180)) {
      alert('Angle B must be between 0° and 180°');
      return;
    }
    if (C && (C <= 0 || C >= 180)) {
      alert('Angle C must be between 0° and 180°');
      return;
    }
    if (A && B && C && Math.abs(A + B + C - 180) > 0.1) {
      alert('Sum of angles must equal 180°');
      return;
    }

    let results = { a, b, c, A, B, C };

    // Law of Cosines: c² = a² + b² - 2ab·cos(C)
    // Law of Sines: a/sin(A) = b/sin(B) = c/sin(C)

    // Case 1: Three sides (SSS)
    if (a && b && c) {
      const cosA = (b * b + c * c - a * a) / (2 * b * c);
      const cosB = (a * a + c * c - b * b) / (2 * a * c);
      const cosC = (a * a + b * b - c * c) / (2 * a * b);
      results.A = (Math.acos(cosA) * 180 / Math.PI).toFixed(2);
      results.B = (Math.acos(cosB) * 180 / Math.PI).toFixed(2);
      results.C = (Math.acos(cosC) * 180 / Math.PI).toFixed(2);
    }
    // Case 2: Two sides and included angle (SAS)
    else if (a && b && C) {
      const radC = C * Math.PI / 180;
      results.c = Math.sqrt(a * a + b * b - 2 * a * b * Math.cos(radC)).toFixed(4);
      const cosA = (b * b + parseFloat(results.c) ** 2 - a * a) / (2 * b * parseFloat(results.c));
      results.A = (Math.acos(cosA) * 180 / Math.PI).toFixed(2);
      results.B = (180 - parseFloat(results.A) - C).toFixed(2);
    }
    else if (a && c && B) {
      const radB = B * Math.PI / 180;
      results.b = Math.sqrt(a * a + c * c - 2 * a * c * Math.cos(radB)).toFixed(4);
      const cosA = (c * c + parseFloat(results.b) ** 2 - a * a) / (2 * c * parseFloat(results.b));
      results.A = (Math.acos(cosA) * 180 / Math.PI).toFixed(2);
      results.C = (180 - parseFloat(results.A) - B).toFixed(2);
    }
    else if (b && c && A) {
      const radA = A * Math.PI / 180;
      results.a = Math.sqrt(b * b + c * c - 2 * b * c * Math.cos(radA)).toFixed(4);
      const cosB = (parseFloat(results.a) ** 2 + c * c - b * b) / (2 * parseFloat(results.a) * c);
      results.B = (Math.acos(cosB) * 180 / Math.PI).toFixed(2);
      results.C = (180 - A - parseFloat(results.B)).toFixed(2);
    }
    // Case 3: One side and two angles (ASA or AAS)
    else if (a && A && B) {
      results.C = (180 - A - B).toFixed(2);
      const radA = A * Math.PI / 180;
      const radB = B * Math.PI / 180;
      const radC = parseFloat(results.C) * Math.PI / 180;
      results.b = (a * Math.sin(radB) / Math.sin(radA)).toFixed(4);
      results.c = (a * Math.sin(radC) / Math.sin(radA)).toFixed(4);
    }
    else if (b && A && B) {
      results.C = (180 - A - B).toFixed(2);
      const radA = A * Math.PI / 180;
      const radB = B * Math.PI / 180;
      const radC = parseFloat(results.C) * Math.PI / 180;
      results.a = (b * Math.sin(radA) / Math.sin(radB)).toFixed(4);
      results.c = (b * Math.sin(radC) / Math.sin(radB)).toFixed(4);
    }
    else if (c && A && B) {
      results.C = (180 - A - B).toFixed(2);
      const radA = A * Math.PI / 180;
      const radB = B * Math.PI / 180;
      const radC = parseFloat(results.C) * Math.PI / 180;
      results.a = (c * Math.sin(radA) / Math.sin(radC)).toFixed(4);
      results.b = (c * Math.sin(radB) / Math.sin(radC)).toFixed(4);
    }
    else if (a && A && C) {
      results.B = (180 - A - C).toFixed(2);
      const radA = A * Math.PI / 180;
      const radB = parseFloat(results.B) * Math.PI / 180;
      const radC = C * Math.PI / 180;
      results.b = (a * Math.sin(radB) / Math.sin(radA)).toFixed(4);
      results.c = (a * Math.sin(radC) / Math.sin(radA)).toFixed(4);
    }
    else if (b && A && C) {
      results.B = (180 - A - C).toFixed(2);
      const radA = A * Math.PI / 180;
      const radB = parseFloat(results.B) * Math.PI / 180;
      const radC = C * Math.PI / 180;
      results.a = (b * Math.sin(radA) / Math.sin(radB)).toFixed(4);
      results.c = (b * Math.sin(radC) / Math.sin(radB)).toFixed(4);
    }
    else if (c && B && C) {
      results.A = (180 - B - C).toFixed(2);
      const radA = parseFloat(results.A) * Math.PI / 180;
      const radB = B * Math.PI / 180;
      const radC = C * Math.PI / 180;
      results.a = (c * Math.sin(radA) / Math.sin(radC)).toFixed(4);
      results.b = (c * Math.sin(radB) / Math.sin(radC)).toFixed(4);
    }
    else if (a && B && C) {
      results.A = (180 - B - C).toFixed(2);
      const radA = parseFloat(results.A) * Math.PI / 180;
      const radB = B * Math.PI / 180;
      const radC = C * Math.PI / 180;
      results.b = (a * Math.sin(radB) / Math.sin(radA)).toFixed(4);
      results.c = (a * Math.sin(radC) / Math.sin(radA)).toFixed(4);
    }
    else if (b && B && C) {
      results.A = (180 - B - C).toFixed(2);
      const radA = parseFloat(results.A) * Math.PI / 180;
      const radB = B * Math.PI / 180;
      const radC = C * Math.PI / 180;
      results.a = (b * Math.sin(radA) / Math.sin(radB)).toFixed(4);
      results.c = (b * Math.sin(radC) / Math.sin(radB)).toFixed(4);
    }
    // Case 4: Two sides and non-included angle (SSA) - Law of Sines
    // a, b, and A
    else if (a && b && A && !B && !C) {
      const radA = A * Math.PI / 180;
      const sinB = (b * Math.sin(radA)) / a;
      if (sinB > 1) {
        alert('No valid triangle with these values');
        return;
      }
      results.B = (Math.asin(sinB) * 180 / Math.PI).toFixed(2);
      results.C = (180 - A - parseFloat(results.B)).toFixed(2);
      const radC = parseFloat(results.C) * Math.PI / 180;
      results.c = (a * Math.sin(radC) / Math.sin(radA)).toFixed(4);
    }
    // a, b, and B
    else if (a && b && B && !A && !C) {
      const radB = B * Math.PI / 180;
      const sinA = (a * Math.sin(radB)) / b;
      if (sinA > 1) {
        alert('No valid triangle with these values');
        return;
      }
      results.A = (Math.asin(sinA) * 180 / Math.PI).toFixed(2);
      results.C = (180 - parseFloat(results.A) - B).toFixed(2);
      const radC = parseFloat(results.C) * Math.PI / 180;
      results.c = (b * Math.sin(radC) / Math.sin(radB)).toFixed(4);
    }
    // a, c, and A
    else if (a && c && A && !B && !C) {
      const radA = A * Math.PI / 180;
      const sinC = (c * Math.sin(radA)) / a;
      if (sinC > 1) {
        alert('No valid triangle with these values');
        return;
      }
      results.C = (Math.asin(sinC) * 180 / Math.PI).toFixed(2);
      results.B = (180 - A - parseFloat(results.C)).toFixed(2);
      const radB = parseFloat(results.B) * Math.PI / 180;
      results.b = (a * Math.sin(radB) / Math.sin(radA)).toFixed(4);
    }
    // a, c, and C
    else if (a && c && C && !A && !B) {
      const radC = C * Math.PI / 180;
      const sinA = (a * Math.sin(radC)) / c;
      if (sinA > 1) {
        alert('No valid triangle with these values');
        return;
      }
      results.A = (Math.asin(sinA) * 180 / Math.PI).toFixed(2);
      results.B = (180 - parseFloat(results.A) - C).toFixed(2);
      const radB = parseFloat(results.B) * Math.PI / 180;
      results.b = (c * Math.sin(radB) / Math.sin(radC)).toFixed(4);
    }
    // b, c, and B
    else if (b && c && B && !A && !C) {
      const radB = B * Math.PI / 180;
      const sinC = (c * Math.sin(radB)) / b;
      if (sinC > 1) {
        alert('No valid triangle with these values');
        return;
      }
      results.C = (Math.asin(sinC) * 180 / Math.PI).toFixed(2);
      results.A = (180 - B - parseFloat(results.C)).toFixed(2);
      const radA = parseFloat(results.A) * Math.PI / 180;
      results.a = (b * Math.sin(radA) / Math.sin(radB)).toFixed(4);
    }
    // b, c, and C
    else if (b && c && C && !A && !B) {
      const radC = C * Math.PI / 180;
      const sinB = (b * Math.sin(radC)) / c;
      if (sinB > 1) {
        alert('No valid triangle with these values');
        return;
      }
      results.B = (Math.asin(sinB) * 180 / Math.PI).toFixed(2);
      results.A = (180 - parseFloat(results.B) - C).toFixed(2);
      const radA = parseFloat(results.A) * Math.PI / 180;
      results.a = (c * Math.sin(radA) / Math.sin(radC)).toFixed(4);
    }

    setTriangleResults(results);
  };

  const clearTriangle = () => {
    setSideA('');
    setSideB('');
    setSideC('');
    setAngleA('');
    setAngleB('');
    setAngleC('');
    setTriangleResults(null);
  };

  const calculateRightTriangle = () => {
    const adj = rtAdjacent ? parseFloat(rtAdjacent) : null;
    const opp = rtOpposite ? parseFloat(rtOpposite) : null;
    const hyp = rtHypotenuse ? parseFloat(rtHypotenuse) : null;
    const ang = rtAngle ? parseFloat(rtAngle) : null;

    let results = {};

    // Given angle and one side
    if (ang && adj && !opp && !hyp) {
      const radAngle = ang * Math.PI / 180;
      results.opposite = (adj * Math.tan(radAngle)).toFixed(4);
      results.hypotenuse = (adj / Math.cos(radAngle)).toFixed(4);
      results.angle = ang.toFixed(2);
      results.adjacent = adj.toFixed(4);
    } else if (ang && opp && !adj && !hyp) {
      const radAngle = ang * Math.PI / 180;
      results.adjacent = (opp / Math.tan(radAngle)).toFixed(4);
      results.hypotenuse = (opp / Math.sin(radAngle)).toFixed(4);
      results.angle = ang.toFixed(2);
      results.opposite = opp.toFixed(4);
    } else if (ang && hyp && !adj && !opp) {
      const radAngle = ang * Math.PI / 180;
      results.adjacent = (hyp * Math.cos(radAngle)).toFixed(4);
      results.opposite = (hyp * Math.sin(radAngle)).toFixed(4);
      results.angle = ang.toFixed(2);
      results.hypotenuse = hyp.toFixed(4);
    }
    // Given two sides
    else if (adj && opp && !hyp && !ang) {
      results.hypotenuse = Math.sqrt(adj * adj + opp * opp).toFixed(4);
      results.angle = (Math.atan(opp / adj) * 180 / Math.PI).toFixed(2);
      results.adjacent = adj.toFixed(4);
      results.opposite = opp.toFixed(4);
    } else if (adj && hyp && !opp && !ang) {
      results.opposite = Math.sqrt(hyp * hyp - adj * adj).toFixed(4);
      results.angle = (Math.acos(adj / hyp) * 180 / Math.PI).toFixed(2);
      results.adjacent = adj.toFixed(4);
      results.hypotenuse = hyp.toFixed(4);
    } else if (opp && hyp && !adj && !ang) {
      results.adjacent = Math.sqrt(hyp * hyp - opp * opp).toFixed(4);
      results.angle = (Math.asin(opp / hyp) * 180 / Math.PI).toFixed(2);
      results.opposite = opp.toFixed(4);
      results.hypotenuse = hyp.toFixed(4);
    }

    setRtResults(results);
  };

  const convertAngle = () => {
    if (degrees) {
      const deg = parseFloat(degrees);
      setAngleConvResults({
        degrees: deg.toFixed(4),
        radians: (deg * Math.PI / 180).toFixed(6),
        gradians: (deg * 10 / 9).toFixed(4)
      });
    } else if (radians) {
      const rad = parseFloat(radians);
      setAngleConvResults({
        degrees: (rad * 180 / Math.PI).toFixed(4),
        radians: rad.toFixed(6),
        gradians: (rad * 200 / Math.PI).toFixed(4)
      });
    }
  };

  const calculateCircle = () => {
    let r = circleRadius ? parseFloat(circleRadius) : null;
    let d = circleDiameter ? parseFloat(circleDiameter) : null;

    if (r) {
      d = r * 2;
    } else if (d) {
      r = d / 2;
    } else {
      return;
    }

    setCircleResults({
      radius: r.toFixed(4),
      diameter: d.toFixed(4),
      circumference: (2 * Math.PI * r).toFixed(4),
      area: (Math.PI * r * r).toFixed(4)
    });
  };

  const calculateTrig = () => {
    const ang = parseFloat(trigAngle);
    if (isNaN(ang)) return;

    const radians = ang * Math.PI / 180;
    setTrigResults({
      sin: Math.sin(radians).toFixed(6),
      cos: Math.cos(radians).toFixed(6),
      tan: Math.tan(radians).toFixed(6),
      csc: (1 / Math.sin(radians)).toFixed(6),
      sec: (1 / Math.cos(radians)).toFixed(6),
      cot: (1 / Math.tan(radians)).toFixed(6)
    });
  };

  const handleScientificCalc = (value) => {
    if (typeof value === 'number') {
      if (waitingForOperand) {
        setDisplay(String(value));
        setWaitingForOperand(false);
      } else {
        setDisplay(display === '0' ? String(value) : display + value);
      }
    } else {
      switch (value) {
        case '.':
          if (!display.includes('.')) {
            setDisplay(display + '.');
            setWaitingForOperand(false);
          }
          break;
        case '±':
          setDisplay(display.charAt(0) === '-' ? display.slice(1) : '-' + display);
          break;
        case 'C':
          setDisplay('0');
          setPreviousValue(null);
          setOperation(null);
          setWaitingForOperand(false);
          break;
        case '+':
        case '-':
        case '×':
        case '÷':
          const current = parseFloat(display);
          if (previousValue === null) {
            setPreviousValue(current);
          } else if (operation) {
            const result = performOperation(previousValue, current, operation);
            setDisplay(String(result));
            setPreviousValue(result);
          }
          setWaitingForOperand(true);
          setOperation(value);
          break;
        case '=':
          if (operation && previousValue !== null) {
            const current = parseFloat(display);
            const result = performOperation(previousValue, current, operation);
            setDisplay(String(result));
            setPreviousValue(null);
            setOperation(null);
            setWaitingForOperand(true);
          }
          break;
        case '√':
          setDisplay(String(Math.sqrt(parseFloat(display))));
          setWaitingForOperand(true);
          break;
        case 'x²':
          const val = parseFloat(display);
          setDisplay(String(val * val));
          setWaitingForOperand(true);
          break;
        case '1/x':
          setDisplay(String(1 / parseFloat(display)));
          setWaitingForOperand(true);
          break;
        case 'sin':
          setDisplay(String(Math.sin(parseFloat(display) * Math.PI / 180)));
          setWaitingForOperand(true);
          break;
        case 'cos':
          setDisplay(String(Math.cos(parseFloat(display) * Math.PI / 180)));
          setWaitingForOperand(true);
          break;
        case 'tan':
          setDisplay(String(Math.tan(parseFloat(display) * Math.PI / 180)));
          setWaitingForOperand(true);
          break;
        case 'π':
          setDisplay(String(Math.PI));
          setWaitingForOperand(true);
          break;
        case 'e':
          setDisplay(String(Math.E));
          setWaitingForOperand(true);
          break;
        case 'ln':
          setDisplay(String(Math.log(parseFloat(display))));
          setWaitingForOperand(true);
          break;
        case 'log':
          setDisplay(String(Math.log10(parseFloat(display))));
          setWaitingForOperand(true);
          break;
      }
    }
  };

  const performOperation = (prev, current, op) => {
    switch (op) {
      case '+': return prev + current;
      case '-': return prev - current;
      case '×': return prev * current;
      case '÷': return prev / current;
      default: return current;
    }
  };

  const renderMathTools = () => {
    const TriangleTypeCard = ({ type, title, description }) => (
      <TouchableOpacity
        style={[
          styles.triangleCard,
          { backgroundColor: theme.cardBackground, borderColor: theme.border },
          triangleType === type && { borderColor: theme.primary, borderWidth: 2 }
        ]}
        onPress={() => setTriangleType(type)}
      >
        <Text style={[styles.triangleCardTitle, { color: theme.text }]}>{title}</Text>
        <View style={styles.triangleCardGraphic}>
          {type === 'right' && (
            <View style={styles.rightTriangleContainer}>
              <View style={[styles.rightTriangleFilled, { borderBottomColor: theme.primary, borderLeftColor: theme.primary }]} />
              <View style={[styles.rightAngleBox, { borderColor: theme.primary }]} />
              <Text style={[styles.vertexLabel, { color: theme.text, bottom: -15, left: -8 }]}>C</Text>
              <Text style={[styles.vertexLabel, { color: theme.text, bottom: -15, right: -8 }]}>B</Text>
              <Text style={[styles.vertexLabel, { color: theme.text, top: -15, left: -8 }]}>A</Text>
              <Text style={[styles.sideLabel, { color: theme.textSecondary, bottom: -10, right: '50%' }]}>a</Text>
              <Text style={[styles.sideLabel, { color: theme.textSecondary, left: -12, top: '50%' }]}>b</Text>
              <Text style={[styles.sideLabel, { color: theme.textSecondary, top: '35%', right: -15 }]}>c</Text>
            </View>
          )}
          {type === 'acute' && (
            <View style={styles.acuteContainer}>
              <View style={[styles.acuteFilled, { borderBottomColor: theme.primary }]} />
              <Text style={[styles.vertexLabel, { color: theme.text, bottom: -15, left: 5 }]}>C</Text>
              <Text style={[styles.vertexLabel, { color: theme.text, bottom: -15, right: 5 }]}>B</Text>
              <Text style={[styles.vertexLabel, { color: theme.text, top: -15, left: 20 }]}>A</Text>
              <Text style={[styles.sideLabel, { color: theme.textSecondary, bottom: -10, left: '50%' }]}>a</Text>
              <Text style={[styles.sideLabel, { color: theme.textSecondary, left: 5, top: '40%' }]}>b</Text>
              <Text style={[styles.sideLabel, { color: theme.textSecondary, right: 5, top: '40%' }]}>c</Text>
            </View>
          )}
          {type === 'obtuse' && (
            <View style={styles.obtuseContainer}>
              <View style={[styles.obtuseFilled, { borderBottomColor: theme.primary }]} />
              <Text style={[styles.vertexLabel, { color: theme.text, bottom: -15, left: 0 }]}>C</Text>
              <Text style={[styles.vertexLabel, { color: theme.text, bottom: -15, right: 0 }]}>B</Text>
              <Text style={[styles.vertexLabel, { color: theme.text, top: -15, left: 5 }]}>A</Text>
              <Text style={[styles.sideLabel, { color: theme.textSecondary, bottom: -10, left: '50%' }]}>a</Text>
              <Text style={[styles.sideLabel, { color: theme.textSecondary, left: -5, top: '40%' }]}>b</Text>
              <Text style={[styles.sideLabel, { color: theme.textSecondary, right: -5, top: '50%' }]}>c</Text>
            </View>
          )}
          {type === 'equilateral' && (
            <View style={styles.equilateralContainer}>
              <View style={[styles.equilateralFilled, { borderBottomColor: theme.primary }]} />
              <Text style={[styles.vertexLabel, { color: theme.text, bottom: -15, left: 0 }]}>C</Text>
              <Text style={[styles.vertexLabel, { color: theme.text, bottom: -15, right: 0 }]}>B</Text>
              <Text style={[styles.vertexLabel, { color: theme.text, top: -15, left: '50%' }]}>A</Text>
              <Text style={[styles.sideLabel, { color: theme.textSecondary, bottom: -10, left: '50%' }]}>a</Text>
              <Text style={[styles.sideLabel, { color: theme.textSecondary, left: 10, top: '40%' }]}>b</Text>
              <Text style={[styles.sideLabel, { color: theme.textSecondary, right: 10, top: '40%' }]}>c</Text>
            </View>
          )}
          {type === 'isosceles' && (
            <View style={styles.isoscelesContainer}>
              <View style={[styles.isoscelesFilled, { borderBottomColor: theme.primary }]} />
              <Text style={[styles.vertexLabel, { color: theme.text, bottom: -15, left: 0 }]}>C</Text>
              <Text style={[styles.vertexLabel, { color: theme.text, bottom: -15, right: 0 }]}>B</Text>
              <Text style={[styles.vertexLabel, { color: theme.text, top: -15, left: '50%' }]}>A</Text>
              <Text style={[styles.sideLabel, { color: theme.textSecondary, bottom: -10, left: '50%' }]}>a</Text>
              <Text style={[styles.sideLabel, { color: theme.textSecondary, left: 12, top: '45%' }]}>c</Text>
              <Text style={[styles.sideLabel, { color: theme.textSecondary, right: 12, top: '45%' }]}>b</Text>
            </View>
          )}
          {type === 'scalene' && (
            <View style={styles.scaleneContainer}>
              <View style={[styles.scaleneFilled, { borderBottomColor: theme.primary }]} />
              <Text style={[styles.vertexLabel, { color: theme.text, bottom: -15, left: 0 }]}>C</Text>
              <Text style={[styles.vertexLabel, { color: theme.text, bottom: -15, right: 0 }]}>B</Text>
              <Text style={[styles.vertexLabel, { color: theme.text, top: -15, left: 10 }]}>A</Text>
              <Text style={[styles.sideLabel, { color: theme.textSecondary, bottom: -10, left: '50%' }]}>a</Text>
              <Text style={[styles.sideLabel, { color: theme.textSecondary, left: 0, top: '45%' }]}>b</Text>
              <Text style={[styles.sideLabel, { color: theme.textSecondary, right: 5, top: '45%' }]}>c</Text>
            </View>
          )}
        </View>
        <Text style={[styles.triangleCardDesc, { color: theme.textSecondary }]}>{description}</Text>
      </TouchableOpacity>
    );

    return (
      <View>
        {/* Triangle Solver Section */}
        <View style={[styles.calculatorCard, { backgroundColor: theme.cardBackground, borderColor: theme.border }]}>
          <Text style={[styles.cardTitle, { color: theme.text }]}>Triangle Solver</Text>
          <Text style={[styles.cardDescription, { color: theme.textSecondary }]}>
            Select triangle type and enter known values
          </Text>

          <View style={styles.triangleTypeContainer}>
            <TriangleTypeCard type="right" title="Right" description="One 90° angle" />
            <TriangleTypeCard type="acute" title="Acute" description="All angles < 90°" />
            <TriangleTypeCard type="obtuse" title="Obtuse" description="One angle > 90°" />
            <TriangleTypeCard type="equilateral" title="Equilateral" description="All sides equal" />
            <TriangleTypeCard type="isosceles" title="Isosceles" description="Two sides equal" />
            <TriangleTypeCard type="scalene" title="Scalene" description="All sides different" />
          </View>

          <View style={styles.inputRow}>
            <View style={styles.inputColumn}>
              <Text style={[styles.inputLabel, { color: theme.text }]}>Side a:</Text>
              <TextInput
                style={[styles.input, { backgroundColor: theme.inputBackground, borderColor: theme.border, color: theme.text }]}
                placeholder="Length"
                placeholderTextColor={theme.textSecondary}
                keyboardType="numeric"
                value={sideA}
                onChangeText={setSideA}
              />
            </View>
            <View style={styles.inputColumn}>
              <Text style={[styles.inputLabel, { color: theme.text }]}>Angle A (°):</Text>
              <TextInput
                style={[styles.input, { backgroundColor: theme.inputBackground, borderColor: theme.border, color: theme.text }]}
                placeholder="Degrees"
                placeholderTextColor={theme.textSecondary}
                keyboardType="numeric"
                value={angleA}
                onChangeText={setAngleA}
              />
            </View>
          </View>

          <View style={styles.inputRow}>
            <View style={styles.inputColumn}>
              <Text style={[styles.inputLabel, { color: theme.text }]}>Side b:</Text>
              <TextInput
                style={[styles.input, { backgroundColor: theme.inputBackground, borderColor: theme.border, color: theme.text }]}
                placeholder="Length"
                placeholderTextColor={theme.textSecondary}
                keyboardType="numeric"
                value={sideB}
                onChangeText={setSideB}
              />
            </View>
            <View style={styles.inputColumn}>
              <Text style={[styles.inputLabel, { color: theme.text }]}>Angle B (°):</Text>
              <TextInput
                style={[styles.input, { backgroundColor: theme.inputBackground, borderColor: theme.border, color: theme.text }]}
                placeholder="Degrees"
                placeholderTextColor={theme.textSecondary}
                keyboardType="numeric"
                value={angleB}
                onChangeText={setAngleB}
              />
            </View>
          </View>

          <View style={styles.inputRow}>
            <View style={styles.inputColumn}>
              <Text style={[styles.inputLabel, { color: theme.text }]}>Side c:</Text>
              <TextInput
                style={[styles.input, { backgroundColor: theme.inputBackground, borderColor: theme.border, color: theme.text }]}
                placeholder="Length"
                placeholderTextColor={theme.textSecondary}
                keyboardType="numeric"
                value={sideC}
                onChangeText={setSideC}
              />
            </View>
            <View style={styles.inputColumn}>
              <Text style={[styles.inputLabel, { color: theme.text }]}>Angle C (°):</Text>
              <TextInput
                style={[styles.input, { backgroundColor: theme.inputBackground, borderColor: theme.border, color: theme.text }]}
                placeholder="Degrees"
                placeholderTextColor={theme.textSecondary}
                keyboardType="numeric"
                value={angleC}
                onChangeText={setAngleC}
              />
            </View>
          </View>

          <View style={styles.buttonRow}>
            <TouchableOpacity
              style={[styles.calculateButton, { backgroundColor: theme.primary, flex: 1, marginRight: 8 }]}
              onPress={calculateTriangle}
            >
              <Text style={[styles.calculateButtonText, { color: theme.primaryText }]}>Calculate</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.clearButton, { backgroundColor: theme.border, flex: 1 }]}
              onPress={clearTriangle}
            >
              <Text style={[styles.clearButtonText, { color: theme.text }]}>Clear</Text>
            </TouchableOpacity>
          </View>

          {triangleResults && (
            <View style={[styles.resultsContainer, { backgroundColor: theme.background, borderColor: theme.border }]}>
              <Text style={[styles.resultTitle, { color: theme.text }]}>Results:</Text>
              <View style={styles.resultRow}>
                <Text style={[styles.resultLabel, { color: theme.textSecondary }]}>Side a:</Text>
                <Text style={[styles.resultValue, { color: theme.primary }]}>{triangleResults.a || 'N/A'}</Text>
              </View>
              <View style={styles.resultRow}>
                <Text style={[styles.resultLabel, { color: theme.textSecondary }]}>Side b:</Text>
                <Text style={[styles.resultValue, { color: theme.primary }]}>{triangleResults.b || 'N/A'}</Text>
              </View>
              <View style={styles.resultRow}>
                <Text style={[styles.resultLabel, { color: theme.textSecondary }]}>Side c:</Text>
                <Text style={[styles.resultValue, { color: theme.primary }]}>{triangleResults.c || 'N/A'}</Text>
              </View>
              <View style={styles.resultRow}>
                <Text style={[styles.resultLabel, { color: theme.textSecondary }]}>Angle A:</Text>
                <Text style={[styles.resultValue, { color: theme.primary }]}>{triangleResults.A ? `${triangleResults.A}°` : 'N/A'}</Text>
              </View>
              <View style={styles.resultRow}>
                <Text style={[styles.resultLabel, { color: theme.textSecondary }]}>Angle B:</Text>
                <Text style={[styles.resultValue, { color: theme.primary }]}>{triangleResults.B ? `${triangleResults.B}°` : 'N/A'}</Text>
              </View>
              <View style={styles.resultRow}>
                <Text style={[styles.resultLabel, { color: theme.textSecondary }]}>Angle C:</Text>
                <Text style={[styles.resultValue, { color: theme.primary }]}>{triangleResults.C ? `${triangleResults.C}°` : 'N/A'}</Text>
              </View>
            </View>
          )}
        </View>

        {/* Right Triangle Quick Solve */}
        <View style={[styles.calculatorCard, { backgroundColor: theme.cardBackground, borderColor: theme.border, marginTop: 16 }]}>
          <Text style={[styles.cardTitle, { color: theme.text }]}>Right Triangle Quick Solve</Text>
          <Text style={[styles.cardDescription, { color: theme.textSecondary }]}>
            Enter any 2 values to solve for the rest
          </Text>

          <View style={styles.inputRow}>
            <View style={styles.inputColumn}>
              <Text style={[styles.inputLabel, { color: theme.text }]}>Adjacent:</Text>
              <TextInput
                style={[styles.input, { backgroundColor: theme.inputBackground, borderColor: theme.border, color: theme.text }]}
                placeholder="Length"
                placeholderTextColor={theme.textSecondary}
                keyboardType="numeric"
                value={rtAdjacent}
                onChangeText={setRtAdjacent}
              />
            </View>
            <View style={styles.inputColumn}>
              <Text style={[styles.inputLabel, { color: theme.text }]}>Opposite:</Text>
              <TextInput
                style={[styles.input, { backgroundColor: theme.inputBackground, borderColor: theme.border, color: theme.text }]}
                placeholder="Length"
                placeholderTextColor={theme.textSecondary}
                keyboardType="numeric"
                value={rtOpposite}
                onChangeText={setRtOpposite}
              />
            </View>
          </View>

          <View style={styles.inputRow}>
            <View style={styles.inputColumn}>
              <Text style={[styles.inputLabel, { color: theme.text }]}>Hypotenuse:</Text>
              <TextInput
                style={[styles.input, { backgroundColor: theme.inputBackground, borderColor: theme.border, color: theme.text }]}
                placeholder="Length"
                placeholderTextColor={theme.textSecondary}
                keyboardType="numeric"
                value={rtHypotenuse}
                onChangeText={setRtHypotenuse}
              />
            </View>
            <View style={styles.inputColumn}>
              <Text style={[styles.inputLabel, { color: theme.text }]}>Angle (°):</Text>
              <TextInput
                style={[styles.input, { backgroundColor: theme.inputBackground, borderColor: theme.border, color: theme.text }]}
                placeholder="Degrees"
                placeholderTextColor={theme.textSecondary}
                keyboardType="numeric"
                value={rtAngle}
                onChangeText={setRtAngle}
              />
            </View>
          </View>

          <TouchableOpacity
            style={[styles.calculateButton, { backgroundColor: theme.primary }]}
            onPress={calculateRightTriangle}
          >
            <Text style={[styles.calculateButtonText, { color: theme.primaryText }]}>Calculate</Text>
          </TouchableOpacity>

          {rtResults && Object.keys(rtResults).length > 0 && (
            <View style={[styles.resultsContainer, { backgroundColor: theme.background, borderColor: theme.border }]}>
              <Text style={[styles.resultTitle, { color: theme.text }]}>Results:</Text>
              <View style={styles.resultRow}>
                <Text style={[styles.resultLabel, { color: theme.textSecondary }]}>Adjacent:</Text>
                <Text style={[styles.resultValue, { color: theme.primary }]}>{rtResults.adjacent || 'N/A'}</Text>
              </View>
              <View style={styles.resultRow}>
                <Text style={[styles.resultLabel, { color: theme.textSecondary }]}>Opposite:</Text>
                <Text style={[styles.resultValue, { color: theme.primary }]}>{rtResults.opposite || 'N/A'}</Text>
              </View>
              <View style={styles.resultRow}>
                <Text style={[styles.resultLabel, { color: theme.textSecondary }]}>Hypotenuse:</Text>
                <Text style={[styles.resultValue, { color: theme.primary }]}>{rtResults.hypotenuse || 'N/A'}</Text>
              </View>
              <View style={styles.resultRow}>
                <Text style={[styles.resultLabel, { color: theme.textSecondary }]}>Angle:</Text>
                <Text style={[styles.resultValue, { color: theme.primary }]}>{rtResults.angle ? `${rtResults.angle}°` : 'N/A'}</Text>
              </View>
            </View>
          )}
        </View>

        {/* Angle Conversion */}
        <View style={[styles.calculatorCard, { backgroundColor: theme.cardBackground, borderColor: theme.border, marginTop: 16 }]}>
          <Text style={[styles.cardTitle, { color: theme.text }]}>Angle Conversion</Text>
          <Text style={[styles.cardDescription, { color: theme.textSecondary }]}>
            Convert between degrees, radians, and gradians
          </Text>

          <View style={styles.inputRow}>
            <View style={styles.inputColumn}>
              <Text style={[styles.inputLabel, { color: theme.text }]}>Degrees:</Text>
              <TextInput
                style={[styles.input, { backgroundColor: theme.inputBackground, borderColor: theme.border, color: theme.text }]}
                placeholder="Enter degrees"
                placeholderTextColor={theme.textSecondary}
                keyboardType="numeric"
                value={degrees}
                onChangeText={setDegrees}
              />
            </View>
            <View style={styles.inputColumn}>
              <Text style={[styles.inputLabel, { color: theme.text }]}>Radians:</Text>
              <TextInput
                style={[styles.input, { backgroundColor: theme.inputBackground, borderColor: theme.border, color: theme.text }]}
                placeholder="Enter radians"
                placeholderTextColor={theme.textSecondary}
                keyboardType="numeric"
                value={radians}
                onChangeText={setRadians}
              />
            </View>
          </View>

          <TouchableOpacity
            style={[styles.calculateButton, { backgroundColor: theme.primary }]}
            onPress={convertAngle}
          >
            <Text style={[styles.calculateButtonText, { color: theme.primaryText }]}>Convert</Text>
          </TouchableOpacity>

          {angleConvResults && (
            <View style={[styles.resultsContainer, { backgroundColor: theme.background, borderColor: theme.border }]}>
              <Text style={[styles.resultTitle, { color: theme.text }]}>Results:</Text>
              <View style={styles.resultRow}>
                <Text style={[styles.resultLabel, { color: theme.textSecondary }]}>Degrees:</Text>
                <Text style={[styles.resultValue, { color: theme.primary }]}>{angleConvResults.degrees}°</Text>
              </View>
              <View style={styles.resultRow}>
                <Text style={[styles.resultLabel, { color: theme.textSecondary }]}>Radians:</Text>
                <Text style={[styles.resultValue, { color: theme.primary }]}>{angleConvResults.radians} rad</Text>
              </View>
              <View style={styles.resultRow}>
                <Text style={[styles.resultLabel, { color: theme.textSecondary }]}>Gradians:</Text>
                <Text style={[styles.resultValue, { color: theme.primary }]}>{angleConvResults.gradians} gon</Text>
              </View>
            </View>
          )}
        </View>

        {/* Circle Calculator */}
        <View style={[styles.calculatorCard, { backgroundColor: theme.cardBackground, borderColor: theme.border, marginTop: 16 }]}>
          <Text style={[styles.cardTitle, { color: theme.text }]}>Circle Calculator</Text>
          <Text style={[styles.cardDescription, { color: theme.textSecondary }]}>
            Enter radius or diameter to calculate properties
          </Text>

          <View style={styles.inputRow}>
            <View style={styles.inputColumn}>
              <Text style={[styles.inputLabel, { color: theme.text }]}>Radius:</Text>
              <TextInput
                style={[styles.input, { backgroundColor: theme.inputBackground, borderColor: theme.border, color: theme.text }]}
                placeholder="Enter radius"
                placeholderTextColor={theme.textSecondary}
                keyboardType="numeric"
                value={circleRadius}
                onChangeText={setCircleRadius}
              />
            </View>
            <View style={styles.inputColumn}>
              <Text style={[styles.inputLabel, { color: theme.text }]}>Diameter:</Text>
              <TextInput
                style={[styles.input, { backgroundColor: theme.inputBackground, borderColor: theme.border, color: theme.text }]}
                placeholder="Enter diameter"
                placeholderTextColor={theme.textSecondary}
                keyboardType="numeric"
                value={circleDiameter}
                onChangeText={setCircleDiameter}
              />
            </View>
          </View>

          <TouchableOpacity
            style={[styles.calculateButton, { backgroundColor: theme.primary }]}
            onPress={calculateCircle}
          >
            <Text style={[styles.calculateButtonText, { color: theme.primaryText }]}>Calculate</Text>
          </TouchableOpacity>

          {circleResults && (
            <View style={[styles.resultsContainer, { backgroundColor: theme.background, borderColor: theme.border }]}>
              <Text style={[styles.resultTitle, { color: theme.text }]}>Results:</Text>
              <View style={styles.resultRow}>
                <Text style={[styles.resultLabel, { color: theme.textSecondary }]}>Radius:</Text>
                <Text style={[styles.resultValue, { color: theme.primary }]}>{circleResults.radius}</Text>
              </View>
              <View style={styles.resultRow}>
                <Text style={[styles.resultLabel, { color: theme.textSecondary }]}>Diameter:</Text>
                <Text style={[styles.resultValue, { color: theme.primary }]}>{circleResults.diameter}</Text>
              </View>
              <View style={styles.resultRow}>
                <Text style={[styles.resultLabel, { color: theme.textSecondary }]}>Circumference:</Text>
                <Text style={[styles.resultValue, { color: theme.primary }]}>{circleResults.circumference}</Text>
              </View>
              <View style={styles.resultRow}>
                <Text style={[styles.resultLabel, { color: theme.textSecondary }]}>Area:</Text>
                <Text style={[styles.resultValue, { color: theme.primary }]}>{circleResults.area}</Text>
              </View>
            </View>
          )}
        </View>

        {/* Trig Values Calculator */}
        <View style={[styles.calculatorCard, { backgroundColor: theme.cardBackground, borderColor: theme.border, marginTop: 16 }]}>
          <Text style={[styles.cardTitle, { color: theme.text }]}>Trigonometric Functions</Text>
          <Text style={[styles.cardDescription, { color: theme.textSecondary }]}>
            Calculate all trig functions for an angle
          </Text>

          <View style={styles.inputGroup}>
            <Text style={[styles.inputLabel, { color: theme.text }]}>Angle (degrees):</Text>
            <TextInput
              style={[styles.input, { backgroundColor: theme.inputBackground, borderColor: theme.border, color: theme.text }]}
              placeholder="Enter angle"
              placeholderTextColor={theme.textSecondary}
              keyboardType="numeric"
              value={trigAngle}
              onChangeText={setTrigAngle}
            />
          </View>

          <TouchableOpacity
            style={[styles.calculateButton, { backgroundColor: theme.primary }]}
            onPress={calculateTrig}
          >
            <Text style={[styles.calculateButtonText, { color: theme.primaryText }]}>Calculate</Text>
          </TouchableOpacity>

          {trigResults && (
            <View style={[styles.resultsContainer, { backgroundColor: theme.background, borderColor: theme.border }]}>
              <Text style={[styles.resultTitle, { color: theme.text }]}>Results:</Text>
              <View style={styles.resultRow}>
                <Text style={[styles.resultLabel, { color: theme.textSecondary }]}>sin({trigAngle}°):</Text>
                <Text style={[styles.resultValue, { color: theme.primary }]}>{trigResults.sin}</Text>
              </View>
              <View style={styles.resultRow}>
                <Text style={[styles.resultLabel, { color: theme.textSecondary }]}>cos({trigAngle}°):</Text>
                <Text style={[styles.resultValue, { color: theme.primary }]}>{trigResults.cos}</Text>
              </View>
              <View style={styles.resultRow}>
                <Text style={[styles.resultLabel, { color: theme.textSecondary }]}>tan({trigAngle}°):</Text>
                <Text style={[styles.resultValue, { color: theme.primary }]}>{trigResults.tan}</Text>
              </View>
              <View style={styles.resultRow}>
                <Text style={[styles.resultLabel, { color: theme.textSecondary }]}>csc({trigAngle}°):</Text>
                <Text style={[styles.resultValue, { color: theme.primary }]}>{trigResults.csc}</Text>
              </View>
              <View style={styles.resultRow}>
                <Text style={[styles.resultLabel, { color: theme.textSecondary }]}>sec({trigAngle}°):</Text>
                <Text style={[styles.resultValue, { color: theme.primary }]}>{trigResults.sec}</Text>
              </View>
              <View style={styles.resultRow}>
                <Text style={[styles.resultLabel, { color: theme.textSecondary }]}>cot({trigAngle}°):</Text>
                <Text style={[styles.resultValue, { color: theme.primary }]}>{trigResults.cot}</Text>
              </View>
            </View>
          )}
        </View>

        {/* Scientific Calculator */}
        <View style={[styles.calculatorCard, { backgroundColor: theme.cardBackground, borderColor: theme.border, marginTop: 16 }]}>
          <Text style={[styles.cardTitle, { color: theme.text }]}>Scientific Calculator</Text>
          <Text style={[styles.cardDescription, { color: theme.textSecondary }]}>
            Full-featured scientific calculator
          </Text>

          <View style={[styles.calcDisplay, { backgroundColor: theme.inputBackground, borderColor: theme.border }]}>
            <Text style={[styles.calcDisplayText, { color: theme.text }]}>{display}</Text>
          </View>

          <View style={styles.calcGrid}>
            <View style={styles.calcRow}>
              <TouchableOpacity style={[styles.calcButton, { backgroundColor: theme.background }]} onPress={() => handleScientificCalc('C')}>
                <Text style={[styles.calcButtonText, { color: theme.primary }]}>C</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.calcButton, { backgroundColor: theme.background }]} onPress={() => handleScientificCalc('±')}>
                <Text style={[styles.calcButtonText, { color: theme.primary }]}>±</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.calcButton, { backgroundColor: theme.background }]} onPress={() => handleScientificCalc('÷')}>
                <Text style={[styles.calcButtonText, { color: theme.primary }]}>÷</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.calcButton, { backgroundColor: theme.background }]} onPress={() => handleScientificCalc('×')}>
                <Text style={[styles.calcButtonText, { color: theme.primary }]}>×</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.calcRow}>
              <TouchableOpacity style={[styles.calcButton, { backgroundColor: theme.background }]} onPress={() => handleScientificCalc(7)}>
                <Text style={[styles.calcButtonText, { color: theme.text }]}>7</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.calcButton, { backgroundColor: theme.background }]} onPress={() => handleScientificCalc(8)}>
                <Text style={[styles.calcButtonText, { color: theme.text }]}>8</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.calcButton, { backgroundColor: theme.background }]} onPress={() => handleScientificCalc(9)}>
                <Text style={[styles.calcButtonText, { color: theme.text }]}>9</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.calcButton, { backgroundColor: theme.background }]} onPress={() => handleScientificCalc('-')}>
                <Text style={[styles.calcButtonText, { color: theme.primary }]}>−</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.calcRow}>
              <TouchableOpacity style={[styles.calcButton, { backgroundColor: theme.background }]} onPress={() => handleScientificCalc(4)}>
                <Text style={[styles.calcButtonText, { color: theme.text }]}>4</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.calcButton, { backgroundColor: theme.background }]} onPress={() => handleScientificCalc(5)}>
                <Text style={[styles.calcButtonText, { color: theme.text }]}>5</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.calcButton, { backgroundColor: theme.background }]} onPress={() => handleScientificCalc(6)}>
                <Text style={[styles.calcButtonText, { color: theme.text }]}>6</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.calcButton, { backgroundColor: theme.background }]} onPress={() => handleScientificCalc('+')}>
                <Text style={[styles.calcButtonText, { color: theme.primary }]}>+</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.calcRow}>
              <TouchableOpacity style={[styles.calcButton, { backgroundColor: theme.background }]} onPress={() => handleScientificCalc(1)}>
                <Text style={[styles.calcButtonText, { color: theme.text }]}>1</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.calcButton, { backgroundColor: theme.background }]} onPress={() => handleScientificCalc(2)}>
                <Text style={[styles.calcButtonText, { color: theme.text }]}>2</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.calcButton, { backgroundColor: theme.background }]} onPress={() => handleScientificCalc(3)}>
                <Text style={[styles.calcButtonText, { color: theme.text }]}>3</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.calcButton, { backgroundColor: theme.primary }]} onPress={() => handleScientificCalc('=')}>
                <Text style={[styles.calcButtonText, { color: theme.primaryText }]}>=</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.calcRow}>
              <TouchableOpacity style={[styles.calcButton, { backgroundColor: theme.background, flex: 2 }]} onPress={() => handleScientificCalc(0)}>
                <Text style={[styles.calcButtonText, { color: theme.text }]}>0</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.calcButton, { backgroundColor: theme.background }]} onPress={() => handleScientificCalc('.')}>
                <Text style={[styles.calcButtonText, { color: theme.text }]}>.</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.calcButton, { backgroundColor: theme.background }]} onPress={() => handleScientificCalc('√')}>
                <Text style={[styles.calcButtonText, { color: theme.primary }]}>√</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.calcRow}>
              <TouchableOpacity style={[styles.calcButton, { backgroundColor: theme.background }]} onPress={() => handleScientificCalc('sin')}>
                <Text style={[styles.calcButtonText, { color: theme.primary }]}>sin</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.calcButton, { backgroundColor: theme.background }]} onPress={() => handleScientificCalc('cos')}>
                <Text style={[styles.calcButtonText, { color: theme.primary }]}>cos</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.calcButton, { backgroundColor: theme.background }]} onPress={() => handleScientificCalc('tan')}>
                <Text style={[styles.calcButtonText, { color: theme.primary }]}>tan</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.calcButton, { backgroundColor: theme.background }]} onPress={() => handleScientificCalc('π')}>
                <Text style={[styles.calcButtonText, { color: theme.primary }]}>π</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.calcRow}>
              <TouchableOpacity style={[styles.calcButton, { backgroundColor: theme.background }]} onPress={() => handleScientificCalc('x²')}>
                <Text style={[styles.calcButtonText, { color: theme.primary }]}>x²</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.calcButton, { backgroundColor: theme.background }]} onPress={() => handleScientificCalc('1/x')}>
                <Text style={[styles.calcButtonText, { color: theme.primary }]}>1/x</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.calcButton, { backgroundColor: theme.background }]} onPress={() => handleScientificCalc('ln')}>
                <Text style={[styles.calcButtonText, { color: theme.primary }]}>ln</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.calcButton, { backgroundColor: theme.background }]} onPress={() => handleScientificCalc('log')}>
                <Text style={[styles.calcButtonText, { color: theme.primary }]}>log</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    );
  };

  const renderTriangle = () => {
    const TriangleTypeCard = ({ type, title, description }) => (
      <TouchableOpacity
        style={[
          styles.triangleCard,
          { backgroundColor: theme.cardBackground, borderColor: theme.border },
          triangleType === type && { borderColor: theme.primary, borderWidth: 2 }
        ]}
        onPress={() => setTriangleType(type)}
      >
        <Text style={[styles.triangleCardTitle, { color: theme.text }]}>{title}</Text>
        <View style={styles.triangleCardGraphic}>
          {type === 'right' && (
            <View style={styles.rightTriangleContainer}>
              <View style={[styles.rightTriangleFilled, { borderBottomColor: theme.primary, borderLeftColor: theme.primary }]} />
              {/* Right angle marker */}
              <View style={[styles.rightAngleBox, { borderColor: theme.primary }]} />
              {/* Labels */}
              <Text style={[styles.vertexLabel, { color: theme.text, bottom: -15, left: -8 }]}>C</Text>
              <Text style={[styles.vertexLabel, { color: theme.text, bottom: -15, right: -8 }]}>A</Text>
              <Text style={[styles.vertexLabel, { color: theme.text, top: -15, left: -8 }]}>B</Text>
              <Text style={[styles.sideLabel, { color: theme.text, bottom: -10, left: 25 }]}>c</Text>
              <Text style={[styles.sideLabel, { color: theme.text, left: -15, top: 25 }]}>b</Text>
              <Text style={[styles.sideLabel, { color: theme.text, right: -20, top: 25 }]}>a</Text>
            </View>
          )}
          {type === 'acute' && (
            <View style={styles.acuteContainer}>
              <View style={[styles.acuteFilled, { borderBottomColor: theme.primary }]} />
              {/* Labels */}
              <Text style={[styles.vertexLabel, { color: theme.text, top: -15, left: 25 }]}>A</Text>
              <Text style={[styles.vertexLabel, { color: theme.text, bottom: -15, left: -5 }]}>B</Text>
              <Text style={[styles.vertexLabel, { color: theme.text, bottom: -15, right: -5 }]}>C</Text>
              <Text style={[styles.sideLabel, { color: theme.text, bottom: -10, left: 25 }]}>a</Text>
              <Text style={[styles.sideLabel, { color: theme.text, left: 2, top: 25 }]}>c</Text>
              <Text style={[styles.sideLabel, { color: theme.text, right: 2, top: 25 }]}>b</Text>
            </View>
          )}
          {type === 'obtuse' && (
            <View style={styles.obtuseContainer}>
              <View style={[styles.obtuseFilled, { borderBottomColor: theme.primary }]} />
              {/* Labels */}
              <Text style={[styles.vertexLabel, { color: theme.text, top: -15, right: -5 }]}>A</Text>
              <Text style={[styles.vertexLabel, { color: theme.text, bottom: -15, left: -8 }]}>B</Text>
              <Text style={[styles.vertexLabel, { color: theme.text, bottom: -15, right: -5 }]}>C</Text>
              <Text style={[styles.sideLabel, { color: theme.text, bottom: -10, left: 25 }]}>a</Text>
              <Text style={[styles.sideLabel, { color: theme.text, left: 8, top: 15 }]}>c</Text>
              <Text style={[styles.sideLabel, { color: theme.text, right: 15, top: 30 }]}>b</Text>
            </View>
          )}
          {type === 'equilateral' && (
            <View style={styles.equilateralContainer}>
              <View style={[styles.equilateralFilled, { borderBottomColor: theme.primary }]} />
              {/* Labels */}
              <Text style={[styles.vertexLabel, { color: theme.text, top: -15, left: 30 }]}>A</Text>
              <Text style={[styles.vertexLabel, { color: theme.text, bottom: -15, left: -5 }]}>B</Text>
              <Text style={[styles.vertexLabel, { color: theme.text, bottom: -15, right: -5 }]}>C</Text>
              <Text style={[styles.sideLabel, { color: theme.text, bottom: -10, left: 30 }]}>a</Text>
              <Text style={[styles.sideLabel, { color: theme.text, left: 5, top: 25 }]}>c</Text>
              <Text style={[styles.sideLabel, { color: theme.text, right: 5, top: 25 }]}>b</Text>
            </View>
          )}
          {type === 'isosceles' && (
            <View style={styles.isoscelesContainer}>
              <View style={[styles.isoscelesFilled, { borderBottomColor: theme.primary }]} />
              {/* Labels */}
              <Text style={[styles.vertexLabel, { color: theme.text, top: -18, left: 32 }]}>A</Text>
              <Text style={[styles.vertexLabel, { color: theme.text, bottom: -15, left: -5 }]}>B</Text>
              <Text style={[styles.vertexLabel, { color: theme.text, bottom: -15, right: -5 }]}>C</Text>
              <Text style={[styles.sideLabel, { color: theme.text, bottom: -10, left: 32 }]}>a</Text>
              <Text style={[styles.sideLabel, { color: theme.text, left: 2, top: 28 }]}>c</Text>
              <Text style={[styles.sideLabel, { color: theme.text, right: 2, top: 28 }]}>b</Text>
            </View>
          )}
          {type === 'scalene' && (
            <View style={styles.scaleneContainer}>
              <View style={[styles.scaleneFilled, { borderBottomColor: theme.primary }]} />
              {/* Labels */}
              <Text style={[styles.vertexLabel, { color: theme.text, top: -15, left: 15 }]}>B</Text>
              <Text style={[styles.vertexLabel, { color: theme.text, bottom: -15, left: -8 }]}>C</Text>
              <Text style={[styles.vertexLabel, { color: theme.text, bottom: -15, right: -8 }]}>A</Text>
              <Text style={[styles.sideLabel, { color: theme.text, bottom: -10, left: 32 }]}>b</Text>
              <Text style={[styles.sideLabel, { color: theme.text, left: 0, top: 25 }]}>a</Text>
              <Text style={[styles.sideLabel, { color: theme.text, right: 8, top: 23 }]}>c</Text>
            </View>
          )}
        </View>
        <Text style={[styles.triangleCardDesc, { color: theme.textSecondary }]}>{description}</Text>
        {triangleType === type && (
          <View style={[styles.selectedBadge, { backgroundColor: theme.primary }]}>
            <Text style={[styles.selectedBadgeText, { color: theme.primaryText }]}>✓ Selected</Text>
          </View>
        )}
      </TouchableOpacity>
    );

    return (
    <View style={[styles.calculatorCard, { backgroundColor: theme.cardBackground, borderColor: theme.border }]}>
      <Text style={[styles.cardTitle, { color: theme.text }]}>Triangle Solver</Text>
      <Text style={[styles.cardDescription, { color: theme.textSecondary }]}>
        Select triangle type to solve
      </Text>

      {/* Triangle Type Selector Grid */}
      <View style={styles.triangleGrid}>
        <TriangleTypeCard 
          type="right" 
          title="Right Triangle" 
          description="One 90° angle"
        />
        <TriangleTypeCard 
          type="acute" 
          title="Acute" 
          description="All angles < 90°"
        />
        <TriangleTypeCard 
          type="obtuse" 
          title="Obtuse" 
          description="One angle > 90°"
        />
        <TriangleTypeCard 
          type="equilateral" 
          title="Equilateral" 
          description="All sides equal"
        />
        <TriangleTypeCard 
          type="isosceles" 
          title="Isosceles" 
          description="Two equal sides"
        />
        <TriangleTypeCard 
          type="scalene" 
          title="Scalene" 
          description="All sides different"
        />
      </View>

      {/* Reference Info */}
      <View style={[styles.referenceInfo, { backgroundColor: theme.background, borderColor: theme.border }]}>
        <Text style={[styles.referenceTitle, { color: theme.text }]}>Reference:</Text>
        <Text style={[styles.infoLine, { color: theme.textSecondary }]}>
          • Side <Text style={{ color: theme.primary, fontWeight: 'bold' }}>a</Text> is opposite angle <Text style={{ fontWeight: 'bold' }}>A</Text>
        </Text>
        <Text style={[styles.infoLine, { color: theme.textSecondary }]}>
          • Side <Text style={{ color: theme.primary, fontWeight: 'bold' }}>b</Text> is opposite angle <Text style={{ fontWeight: 'bold' }}>B</Text>
        </Text>
        <Text style={[styles.infoLine, { color: theme.textSecondary }]}>
          • Side <Text style={{ color: theme.primary, fontWeight: 'bold' }}>c</Text> is opposite angle <Text style={{ fontWeight: 'bold' }}>C</Text>
        </Text>
      </View>

      {/* Side Inputs */}
      <View style={styles.twoColumnInputs}>
        <View style={styles.halfInput}>
          <Text style={[styles.inputLabel, { color: theme.text }]}>Side a:</Text>
          <TextInput
            style={[styles.input, { backgroundColor: theme.inputBackground, borderColor: theme.border, color: theme.text }]}
            placeholder="Side a"
            placeholderTextColor={theme.textSecondary}
            keyboardType="numeric"
            value={sideA}
            onChangeText={setSideA}
          />
        </View>
        <View style={styles.halfInput}>
          <Text style={[styles.inputLabel, { color: theme.text }]}>Angle A (°):</Text>
          <TextInput
            style={[styles.input, { backgroundColor: theme.inputBackground, borderColor: theme.border, color: theme.text }]}
            placeholder="Angle A"
            placeholderTextColor={theme.textSecondary}
            keyboardType="numeric"
            value={angleA}
            onChangeText={setAngleA}
          />
        </View>
      </View>

      <View style={styles.twoColumnInputs}>
        <View style={styles.halfInput}>
          <Text style={[styles.inputLabel, { color: theme.text }]}>Side b:</Text>
          <TextInput
            style={[styles.input, { backgroundColor: theme.inputBackground, borderColor: theme.border, color: theme.text }]}
            placeholder="Side b"
            placeholderTextColor={theme.textSecondary}
            keyboardType="numeric"
            value={sideB}
            onChangeText={setSideB}
          />
        </View>
        <View style={styles.halfInput}>
          <Text style={[styles.inputLabel, { color: theme.text }]}>Angle B (°):</Text>
          <TextInput
            style={[styles.input, { backgroundColor: theme.inputBackground, borderColor: theme.border, color: theme.text }]}
            placeholder="Angle B"
            placeholderTextColor={theme.textSecondary}
            keyboardType="numeric"
            value={angleB}
            onChangeText={setAngleB}
          />
        </View>
      </View>

      <View style={styles.twoColumnInputs}>
        <View style={styles.halfInput}>
          <Text style={[styles.inputLabel, { color: theme.text }]}>Side c:</Text>
          <TextInput
            style={[styles.input, { backgroundColor: theme.inputBackground, borderColor: theme.border, color: theme.text }]}
            placeholder="Side c"
            placeholderTextColor={theme.textSecondary}
            keyboardType="numeric"
            value={sideC}
            onChangeText={setSideC}
          />
        </View>
        <View style={styles.halfInput}>
          <Text style={[styles.inputLabel, { color: theme.text }]}>Angle C (°):</Text>
          <TextInput
            style={[styles.input, { backgroundColor: theme.inputBackground, borderColor: theme.border, color: theme.text }]}
            placeholder="Angle C"
            placeholderTextColor={theme.textSecondary}
            keyboardType="numeric"
            value={angleC}
            onChangeText={setAngleC}
          />
        </View>
      </View>

      <TouchableOpacity
        style={[styles.calculateButton, { backgroundColor: theme.primary }]}
        onPress={calculateTriangle}
      >
        <Text style={[styles.calculateButtonText, { color: theme.primaryText }]}>Solve Triangle</Text>
      </TouchableOpacity>

      {triangleResults && (
        <View style={[styles.resultsContainer, { backgroundColor: theme.background, borderColor: theme.border }]}>
          <Text style={[styles.resultTitle, { color: theme.text }]}>Solution:</Text>
          <View style={styles.resultRow}>
            <Text style={[styles.resultLabel, { color: theme.textSecondary }]}>Side a:</Text>
            <Text style={[styles.resultValue, { color: theme.primary }]}>{triangleResults.a || 'N/A'}</Text>
          </View>
          <View style={styles.resultRow}>
            <Text style={[styles.resultLabel, { color: theme.textSecondary }]}>Side b:</Text>
            <Text style={[styles.resultValue, { color: theme.primary }]}>{triangleResults.b || 'N/A'}</Text>
          </View>
          <View style={styles.resultRow}>
            <Text style={[styles.resultLabel, { color: theme.textSecondary }]}>Side c:</Text>
            <Text style={[styles.resultValue, { color: theme.primary }]}>{triangleResults.c || 'N/A'}</Text>
          </View>
          <View style={styles.resultRow}>
            <Text style={[styles.resultLabel, { color: theme.textSecondary }]}>Angle A:</Text>
            <Text style={[styles.resultValue, { color: theme.primary }]}>{triangleResults.A ? `${triangleResults.A}°` : 'N/A'}</Text>
          </View>
          <View style={styles.resultRow}>
            <Text style={[styles.resultLabel, { color: theme.textSecondary }]}>Angle B:</Text>
            <Text style={[styles.resultValue, { color: theme.primary }]}>{triangleResults.B ? `${triangleResults.B}°` : 'N/A'}</Text>
          </View>
          <View style={styles.resultRow}>
            <Text style={[styles.resultLabel, { color: theme.textSecondary }]}>Angle C:</Text>
            <Text style={[styles.resultValue, { color: theme.primary }]}>{triangleResults.C ? `${triangleResults.C}°` : 'N/A'}</Text>
          </View>
        </View>
      )}
    </View>
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={[styles.header, { backgroundColor: theme.headerBackground }]}>
        <Text style={[styles.title, { color: theme.text }]}>Math Calculations</Text>
        <Text style={[styles.subtitle, { color: theme.textSecondary }]}>General math tools and functions</Text>
      </View>

      <ScrollView 
        style={styles.contentScroll} 
        showsVerticalScrollIndicator={false}
        decelerationRate="fast"
        scrollEventThrottle={16}
        nestedScrollEnabled={true}
      >
        {renderMathTools()}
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
    borderBottomColor: '#e0e0e0',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
  },
  calculatorScroll: {
    maxHeight: 70,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  calculatorContainer: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 8,
  },
  calculatorButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    marginRight: 8,
    borderWidth: 1,
    minWidth: 120,
  },
  calculatorButtonText: {
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
  contentScroll: {
    flex: 1,
    padding: 16,
  },
  calculatorCard: {
    borderRadius: 12,
    padding: 20,
    borderWidth: 1,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  cardDescription: {
    fontSize: 14,
    marginBottom: 20,
  },
  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  calculateButton: {
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
  },
  calculateButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  buttonRow: {
    flexDirection: 'row',
    marginTop: 8,
  },
  clearButton: {
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ccc',
  },
  clearButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  resultsContainer: {
    marginTop: 20,
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
  },
  resultTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  resultRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  resultLabel: {
    fontSize: 16,
  },
  resultValue: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  resultSubtitle: {
    fontSize: 15,
    fontWeight: '600',
    marginTop: 8,
  },
  sectionDivider: {
    height: 1,
    width: '100%',
  },
  infoBox: {
    marginTop: 12,
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#f8f9fa',
  },
  infoText: {
    fontSize: 13,
    fontStyle: 'italic',
  },
  triangleGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginVertical: 16,
  },
  triangleTypeContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 10,
    marginVertical: 12,
  },
  triangleCard: {
    width: '48%',
    borderRadius: 12,
    borderWidth: 1,
    padding: 12,
    alignItems: 'center',
    minHeight: 140,
  },
  triangleCardTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'center',
  },
  triangleCardGraphic: {
    width: 70,
    height: 70,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 6,
  },
  triangleCardDesc: {
    fontSize: 11,
    textAlign: 'center',
    marginTop: 6,
  },
  selectedBadge: {
    marginTop: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  selectedBadgeText: {
    fontSize: 11,
    fontWeight: 'bold',
  },
  // Right triangle shape
  rightTriangleContainer: {
    position: 'relative',
    width: 60,
    height: 70,
  },
  rightTriangleFilled: {
    width: 0,
    height: 0,
    backgroundColor: 'transparent',
    borderStyle: 'solid',
    borderLeftWidth: 60,
    borderBottomWidth: 60,
    borderLeftColor: 'transparent',
    position: 'absolute',
    top: 5,
    left: 0,
    opacity: 0.3,
  },
  rightAngleBox: {
    position: 'absolute',
    width: 10,
    height: 10,
    bottom: 5,
    left: 0,
    borderRightWidth: 2,
    borderTopWidth: 2,
  },
  // Equilateral triangle
  equilateralContainer: {
    position: 'relative',
    width: 70,
    height: 70,
  },
  equilateralFilled: {
    width: 0,
    height: 0,
    backgroundColor: 'transparent',
    borderStyle: 'solid',
    borderLeftWidth: 35,
    borderRightWidth: 35,
    borderBottomWidth: 60,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    position: 'absolute',
    top: 5,
    left: 0,
    opacity: 0.3,
  },
  // Acute triangle (sharper angles)
  acuteContainer: {
    position: 'relative',
    width: 60,
    height: 60,
  },
  acuteFilled: {
    width: 0,
    height: 0,
    backgroundColor: 'transparent',
    borderStyle: 'solid',
    borderLeftWidth: 30,
    borderRightWidth: 30,
    borderBottomWidth: 50,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    position: 'absolute',
    top: 5,
    left: 0,
    opacity: 0.3,
  },
  // Obtuse triangle (one wide angle)
  obtuseContainer: {
    position: 'relative',
    width: 70,
    height: 60,
  },
  obtuseFilled: {
    width: 0,
    height: 0,
    backgroundColor: 'transparent',
    borderStyle: 'solid',
    borderLeftWidth: 15,
    borderRightWidth: 50,
    borderBottomWidth: 45,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    position: 'absolute',
    top: 10,
    left: 5,
    opacity: 0.3,
  },
  // Isosceles triangle
  isoscelesContainer: {
    position: 'relative',
    width: 75,
    height: 70,
  },
  isoscelesFilled: {
    width: 0,
    height: 0,
    backgroundColor: 'transparent',
    borderStyle: 'solid',
    borderLeftWidth: 37,
    borderRightWidth: 37,
    borderBottomWidth: 60,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    position: 'absolute',
    top: 5,
    left: 0,
    opacity: 0.3,
  },
  // Scalene triangle (more pronounced differences)
  scaleneContainer: {
    position: 'relative',
    width: 70,
    height: 70,
  },
  scaleneFilled: {
    width: 0,
    height: 0,
    backgroundColor: 'transparent',
    borderStyle: 'solid',
    borderLeftWidth: 20,
    borderRightWidth: 50,
    borderBottomWidth: 60,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    position: 'absolute',
    top: 5,
    left: 0,
    opacity: 0.3,
  },
  // Tick marks for equal sides
  tickMarkHorizontal: {
    position: 'absolute',
    width: 10,
    height: 2,
  },
  tickMarkDiagonal: {
    position: 'absolute',
    width: 10,
    height: 2,
  },
  doubleTick1: {
    position: 'absolute',
    width: 10,
    height: 2,
  },
  doubleTick2: {
    position: 'absolute',
    width: 10,
    height: 2,
  },
  tripleTick1: {
    position: 'absolute',
    width: 10,
    height: 2,
  },
  tripleTick2: {
    position: 'absolute',
    width: 10,
    height: 2,
  },
  tripleTick3: {
    position: 'absolute',
    width: 10,
    height: 2,
  },
  // Labels for vertices and sides
  vertexLabel: {
    position: 'absolute',
    fontSize: 14,
    fontWeight: 'bold',
  },
  sideLabel: {
    position: 'absolute',
    fontSize: 13,
    fontWeight: '600',
    fontStyle: 'italic',
  },
  referenceInfo: {
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    marginBottom: 16,
  },
  referenceTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  infoLine: {
    fontSize: 13,
    marginBottom: 4,
  },
  twoColumnInputs: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 16,
  },
  halfInput: {
    flex: 1,
  },
  // Drill Point Styles
  drillPointTypeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginVertical: 12,
  },
  drillPointCard: {
    width: '48%',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: 'center',
  },
  drillPointGraphic: {
    height: 100,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 8,
  },
  drillPointVisual: {
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingTop: 10,
  },
  drillShaft: {
    width: 24,
    height: 30,
    marginTop: -2,
  },
  angleLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: 8,
  },
  calcDisplay: {
    padding: 16,
    marginBottom: 12,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: 'flex-end',
  },
  calcDisplayText: {
    fontSize: 32,
    fontWeight: 'bold',
  },
  calcGrid: {
    gap: 8,
  },
  calcRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 8,
  },
  calcButton: {
    flex: 1,
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 56,
  },
  calcButtonText: {
    fontSize: 18,
    fontWeight: '600',
  },
});

export default CalculationsScreen;
