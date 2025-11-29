import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { 
  Path, 
  Line, 
  Text as SvgText, 
  G, 
  Circle,
  Rect
} from 'react-native-svg';

const ThreadCrossSectionGraphic = ({ threadType = 'metric', pitch = '1.5', width = 200, height = 150 }) => {
  const drawMetricCrossSection = () => {
    const centerY = height / 2;
    const threadHeight = 40;
    const rootRadius = 20;
    const majorRadius = rootRadius + threadHeight;
    
    return (
      <G>
        {/* Major diameter circle */}
        <Circle
          cx={width/2}
          cy={centerY}
          r={majorRadius}
          fill="none"
          stroke="#007AFF"
          strokeWidth="2"
          strokeDasharray="3,3"
        />
        
        {/* Minor diameter circle */}
        <Circle
          cx={width/2}
          cy={centerY}
          r={rootRadius}
          fill="none"
          stroke="#007AFF"
          strokeWidth="1"
        />
        
        {/* Thread profile (60° metric) */}
        <Path
          d={`M ${width/2 - 15} ${centerY - majorRadius} 
              L ${width/2} ${centerY - rootRadius} 
              L ${width/2 + 15} ${centerY - majorRadius}
              M ${width/2 - 15} ${centerY + majorRadius} 
              L ${width/2} ${centerY + rootRadius} 
              L ${width/2 + 15} ${centerY + majorRadius}`}
          stroke="#333"
          strokeWidth="2"
          fill="none"
        />
        
        {/* 60° angle indicators */}
        <Path
          d={`M ${width/2 - 25} ${centerY - majorRadius + 5} 
              A 10 10 0 0 1 ${width/2 - 10} ${centerY - majorRadius - 5}`}
          stroke="#FF6B35"
          strokeWidth="1"
          fill="none"
        />
        
        {/* Dimension lines */}
        <Line
          x1={width/2 - majorRadius - 10}
          y1={centerY - majorRadius}
          x2={width/2 - majorRadius - 10}
          y2={centerY + majorRadius}
          stroke="#666"
          strokeWidth="1"
        />
        
        {/* Labels */}
        <SvgText
          x={width/2 - majorRadius - 25}
          y={centerY}
          fontSize="10"
          fill="#666"
          textAnchor="middle"
          transform={`rotate(-90, ${width/2 - majorRadius - 25}, ${centerY})`}
        >
          Major Ø
        </SvgText>
        
        <SvgText
          x={width/2 + majorRadius + 15}
          y={centerY - 10}
          fontSize="10"
          fill="#FF6B35"
          textAnchor="start"
        >
          60°
        </SvgText>
      </G>
    );
  };

  const drawUNCCrossSection = () => {
    const centerY = height / 2;
    const threadHeight = 35;
    const rootRadius = 22;
    const majorRadius = rootRadius + threadHeight;
    
    return (
      <G>
        {/* Major diameter circle */}
        <Circle
          cx={width/2}
          cy={centerY}
          r={majorRadius}
          fill="none"
          stroke="#34C759"
          strokeWidth="2"
          strokeDasharray="3,3"
        />
        
        {/* Minor diameter circle */}
        <Circle
          cx={width/2}
          cy={centerY}
          r={rootRadius}
          fill="none"
          stroke="#34C759"
          strokeWidth="1"
        />
        
        {/* Thread profile (60° UNC with flattened root) */}
        <Path
          d={`M ${width/2 - 15} ${centerY - majorRadius} 
              L ${width/2} ${centerY - rootRadius - 3} 
              L ${width/2} ${centerY - rootRadius + 3}
              L ${width/2 + 15} ${centerY - majorRadius}
              M ${width/2 - 15} ${centerY + majorRadius} 
              L ${width/2} ${centerY + rootRadius + 3} 
              L ${width/2} ${centerY + rootRadius - 3}
              L ${width/2 + 15} ${centerY + majorRadius}`}
          stroke="#333"
          strokeWidth="2"
          fill="none"
        />
        
        {/* Flattened root indicator */}
        <Line
          x1={width/2}
          y1={centerY - rootRadius - 3}
          x2={width/2}
          y2={centerY - rootRadius + 3}
          stroke="#FF6B35"
          strokeWidth="3"
        />
        
        {/* Labels */}
        <SvgText
          x={width/2 + majorRadius + 15}
          y={centerY - 10}
          fontSize="10"
          fill="#FF6B35"
          textAnchor="start"
        >
          Flat Root
        </SvgText>
      </G>
    );
  };

  const getCrossSectionGraphic = () => {
    switch (threadType) {
      case 'unc':
      case 'unf':
        return drawUNCCrossSection();
      default:
        return drawMetricCrossSection();
    }
  };

  return (
    <View style={styles.container}>
      <Svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        {getCrossSectionGraphic()}
        
        {/* Title */}
        <SvgText
          x={width/2}
          y="20"
          fontSize="14"
          textAnchor="middle"
          fill="#333"
          fontWeight="bold"
        >
          {threadType.toUpperCase()} Thread Profile
        </SvgText>
        
        {/* Pitch label */}
        {pitch && (
          <SvgText
            x={width/2}
            y={height - 10}
            fontSize="12"
            textAnchor="middle"
            fill="#666"
          >
            Pitch: {pitch}mm
          </SvgText>
        )}
      </Svg>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 8,
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 8,
  },
});

export default ThreadCrossSectionGraphic;