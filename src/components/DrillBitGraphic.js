import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { 
  Circle, 
  Line, 
  Text as SvgText, 
  G,
  Path,
  Polygon
} from 'react-native-svg';

const DrillBitGraphic = ({ drillType = 'standard', size = '1/4', width = 150, height = 60 }) => {
  const drawStandardDrill = () => {
    const tipX = width - 20;
    const tipY = height / 2;
    const shankX = 20;
    const radius = 8;
    
    return (
      <G>
        {/* Drill bit body */}
        <Line
          x1={shankX}
          y1={tipY - radius}
          x2={tipX - 15}
          y2={tipY - radius}
          stroke="#666"
          strokeWidth="2"
        />
        <Line
          x1={shankX}
          y1={tipY + radius}
          x2={tipX - 15}
          y2={tipY + radius}
          stroke="#666"
          strokeWidth="2"
        />
        
        {/* Drill tip */}
        <Path
          d={`M ${tipX - 15} ${tipY - radius} L ${tipX} ${tipY} L ${tipX - 15} ${tipY + radius}`}
          fill="none"
          stroke="#666"
          strokeWidth="2"
        />
        
        {/* Flutes (spiral lines) */}
        <Path
          d={`M ${shankX + 10} ${tipY - radius} Q ${shankX + 30} ${tipY} ${shankX + 50} ${tipY - radius/2} Q ${shankX + 70} ${tipY - radius} ${shankX + 90} ${tipY}`}
          fill="none"
          stroke="#999"
          strokeWidth="1"
        />
        <Path
          d={`M ${shankX + 10} ${tipY + radius} Q ${shankX + 30} ${tipY} ${shankX + 50} ${tipY + radius/2} Q ${shankX + 70} ${tipY + radius} ${shankX + 90} ${tipY}`}
          fill="none"
          stroke="#999"
          strokeWidth="1"
        />
      </G>
    );
  };

  const drawBradPoint = () => {
    const tipX = width - 20;
    const tipY = height / 2;
    const shankX = 20;
    const radius = 8;
    
    return (
      <G>
        {/* Drill bit body */}
        <Line
          x1={shankX}
          y1={tipY - radius}
          x2={tipX - 15}
          y2={tipY - radius}
          stroke="#8B4513"
          strokeWidth="2"
        />
        <Line
          x1={shankX}
          y1={tipY + radius}
          x2={tipX - 15}
          y2={tipY + radius}
          stroke="#8B4513"
          strokeWidth="2"
        />
        
        {/* Brad point tip */}
        <Circle
          cx={tipX}
          cy={tipY}
          r="2"
          fill="#333"
        />
        
        {/* Spurs */}
        <Line
          x1={tipX - 5}
          y1={tipY - radius}
          x2={tipX - 2}
          y2={tipY - radius + 3}
          stroke="#333"
          strokeWidth="1.5"
        />
        <Line
          x1={tipX - 5}
          y1={tipY + radius}
          x2={tipX - 2}
          y2={tipY + radius - 3}
          stroke="#333"
          strokeWidth="1.5"
        />
        
        {/* Cutting edges */}
        <Path
          d={`M ${tipX - 15} ${tipY - radius} L ${tipX - 2} ${tipY} L ${tipX - 15} ${tipY + radius}`}
          fill="none"
          stroke="#8B4513"
          strokeWidth="2"
        />
      </G>
    );
  };

  const drawSpadeBit = () => {
    const tipX = width - 20;
    const tipY = height / 2;
    const shankX = 20;
    const bladeWidth = 20;
    
    return (
      <G>
        {/* Shank */}
        <Line
          x1={shankX}
          y1={tipY}
          x2={tipX - bladeWidth}
          y2={tipY}
          stroke="#666"
          strokeWidth="3"
        />
        
        {/* Spade blade */}
        <Polygon
          points={`${tipX - bladeWidth},${tipY - bladeWidth/2} ${tipX},${tipY} ${tipX - bladeWidth},${tipY + bladeWidth/2} ${tipX - bladeWidth - 5},${tipY + bladeWidth/2 - 2} ${tipX - bladeWidth - 5},${tipY - bladeWidth/2 + 2}`}
          fill="#888"
          stroke="#333"
          strokeWidth="1"
        />
        
        {/* Center point */}
        <Circle
          cx={tipX}
          cy={tipY}
          r="1.5"
          fill="#333"
        />
      </G>
    );
  };

  const getDrillGraphic = () => {
    switch (drillType) {
      case 'brad':
        return drawBradPoint();
      case 'spade':
        return drawSpadeBit();
      default:
        return drawStandardDrill();
    }
  };

  const getDrillColor = () => {
    switch (drillType) {
      case 'brad':
        return '#8B4513';
      case 'spade':
        return '#888';
      default:
        return '#666';
    }
  };

  return (
    <View style={styles.container}>
      <Svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        {getDrillGraphic()}
        
        {/* Size label */}
        <SvgText
          x={width/2}
          y="15"
          fontSize="12"
          textAnchor="middle"
          fill="#333"
          fontWeight="bold"
        >
          {size}
        </SvgText>
        
        {/* Drill type label */}
        <SvgText
          x={width/2}
          y={height - 5}
          fontSize="10"
          textAnchor="middle"
          fill="#666"
        >
          {drillType === 'brad' ? 'Brad Point' : drillType === 'spade' ? 'Spade Bit' : 'Twist Drill'}
        </SvgText>
      </Svg>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 8,
  },
});

export default DrillBitGraphic;