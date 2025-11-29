import React from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, { 
  Path, 
  Line, 
  Text as SvgText, 
  G, 
  Circle,
  Polygon,
  Ellipse
} from 'react-native-svg';

// BSPP (British Standard Pipe Parallel) Thread
export const BSPPThreadGraphic = ({ width = 200, height = 100 }) => {
  const threadHeight = 16;
  const threadCount = 6;
  const threadWidth = width / threadCount;
  
  let pathData = '';
  for (let i = 0; i < threadCount; i++) {
    const x = i * threadWidth;
    const nextX = (i + 1) * threadWidth;
    
    // 55° BSPP thread profile
    pathData += `M ${x} ${height/2 - threadHeight/2} `;
    pathData += `L ${x + threadWidth/2.5} ${height/2} `;
    pathData += `L ${nextX} ${height/2 - threadHeight/2} `;
    pathData += `L ${nextX} ${height/2 + threadHeight/2} `;
    pathData += `L ${x + threadWidth/2.5} ${height/2} `;
    pathData += `L ${x} ${height/2 + threadHeight/2} Z `;
  }
  
  return (
    <View style={styles.container}>
      <Svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        <Path d={pathData} fill="#FF6B6B" stroke="#333" strokeWidth="1" opacity="0.8" />
        <Line x1="0" y1={height/2} x2={width} y2={height/2} stroke="#666" strokeWidth="1" strokeDasharray="3,3" />
        <SvgText x={width/2} y="15" fontSize="12" textAnchor="middle" fill="#333" fontWeight="bold">
          BSPP Thread
        </SvgText>
        <SvgText x={width/2} y={height - 5} fontSize="10" textAnchor="middle" fill="#666">
          55° British Standard
        </SvgText>
      </Svg>
    </View>
  );
};

// Buttress Thread
export const ButtressThreadGraphic = ({ width = 200, height = 100 }) => {
  const threadHeight = 20;
  const threadCount = 4;
  const threadWidth = width / threadCount;
  
  let pathData = '';
  for (let i = 0; i < threadCount; i++) {
    const x = i * threadWidth;
    const nextX = (i + 1) * threadWidth;
    
    // Asymmetric buttress thread (7° and 45°)
    pathData += `M ${x} ${height/2 - threadHeight/2} `;
    pathData += `L ${x + threadWidth * 0.8} ${height/2} `;
    pathData += `L ${nextX} ${height/2 - threadHeight/2} `;
    pathData += `L ${nextX} ${height/2 + threadHeight/2} `;
    pathData += `L ${x + threadWidth * 0.2} ${height/2} `;
    pathData += `L ${x} ${height/2 + threadHeight/2} Z `;
  }
  
  return (
    <View style={styles.container}>
      <Svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        <Path d={pathData} fill="#4ECDC4" stroke="#333" strokeWidth="1" opacity="0.8" />
        <Line x1="0" y1={height/2} x2={width} y2={height/2} stroke="#666" strokeWidth="1" strokeDasharray="3,3" />
        <SvgText x={width/2} y="15" fontSize="12" textAnchor="middle" fill="#333" fontWeight="bold">
          Buttress Thread
        </SvgText>
        <SvgText x={width/2} y={height - 5} fontSize="10" textAnchor="middle" fill="#666">
          7°/45° Asymmetric
        </SvgText>
      </Svg>
    </View>
  );
};

// Trapezoidal Thread (ACME)
export const TrapezoidalThreadGraphic = ({ width = 200, height = 100 }) => {
  const threadHeight = 18;
  const threadCount = 5;
  const threadWidth = width / threadCount;
  
  let pathData = '';
  for (let i = 0; i < threadCount; i++) {
    const x = i * threadWidth;
    const nextX = (i + 1) * threadWidth;
    
    // 29° trapezoidal thread
    pathData += `M ${x} ${height/2 - threadHeight/2} `;
    pathData += `L ${x + threadWidth * 0.2} ${height/2} `;
    pathData += `L ${x + threadWidth * 0.8} ${height/2} `;
    pathData += `L ${nextX} ${height/2 - threadHeight/2} `;
    pathData += `L ${nextX} ${height/2 + threadHeight/2} `;
    pathData += `L ${x + threadWidth * 0.8} ${height/2} `;
    pathData += `L ${x + threadWidth * 0.2} ${height/2} `;
    pathData += `L ${x} ${height/2 + threadHeight/2} Z `;
  }
  
  return (
    <View style={styles.container}>
      <Svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        <Path d={pathData} fill="#45B7D1" stroke="#333" strokeWidth="1" opacity="0.8" />
        <Line x1="0" y1={height/2} x2={width} y2={height/2} stroke="#666" strokeWidth="1" strokeDasharray="3,3" />
        <SvgText x={width/2} y="15" fontSize="12" textAnchor="middle" fill="#333" fontWeight="bold">
          Trapezoidal Thread
        </SvgText>
        <SvgText x={width/2} y={height - 5} fontSize="10" textAnchor="middle" fill="#666">
          29° ACME/Metric Trap
        </SvgText>
      </Svg>
    </View>
  );
};

// Knuckle Thread
export const KnuckleThreadGraphic = ({ width = 200, height = 100 }) => {
  const threadHeight = 16;
  const threadCount = 6;
  const threadWidth = width / threadCount;
  
  return (
    <View style={styles.container}>
      <Svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        {/* Rounded knuckle thread profile */}
        {Array.from({ length: threadCount }, (_, i) => {
          const x = i * threadWidth;
          const centerX = x + threadWidth / 2;
          return (
            <G key={i}>
              <Circle
                cx={centerX}
                cy={height/2 - threadHeight/4}
                r={threadWidth/4}
                fill="#FFA07A"
                stroke="#333"
                strokeWidth="1"
                opacity="0.8"
              />
              <Circle
                cx={centerX}
                cy={height/2 + threadHeight/4}
                r={threadWidth/4}
                fill="#FFA07A"
                stroke="#333"
                strokeWidth="1"
                opacity="0.8"
              />
            </G>
          );
        })}
        <Line x1="0" y1={height/2} x2={width} y2={height/2} stroke="#666" strokeWidth="1" strokeDasharray="3,3" />
        <SvgText x={width/2} y="15" fontSize="12" textAnchor="middle" fill="#333" fontWeight="bold">
          Knuckle Thread
        </SvgText>
        <SvgText x={width/2} y={height - 5} fontSize="10" textAnchor="middle" fill="#666">
          Rounded Profile
        </SvgText>
      </Svg>
    </View>
  );
};

// Square Thread
export const SquareThreadGraphic = ({ width = 200, height = 100 }) => {
  const threadHeight = 20;
  const threadCount = 4;
  const threadWidth = width / threadCount;
  
  let pathData = '';
  for (let i = 0; i < threadCount; i++) {
    const x = i * threadWidth;
    const nextX = (i + 1) * threadWidth;
    
    // Square thread profile
    pathData += `M ${x} ${height/2 - threadHeight/2} `;
    pathData += `L ${x + threadWidth/3} ${height/2 - threadHeight/2} `;
    pathData += `L ${x + threadWidth/3} ${height/2 + threadHeight/2} `;
    pathData += `L ${x + 2*threadWidth/3} ${height/2 + threadHeight/2} `;
    pathData += `L ${x + 2*threadWidth/3} ${height/2 - threadHeight/2} `;
    pathData += `L ${nextX} ${height/2 - threadHeight/2} `;
    pathData += `L ${nextX} ${height/2 + threadHeight/2} `;
    pathData += `L ${x} ${height/2 + threadHeight/2} Z `;
  }
  
  return (
    <View style={styles.container}>
      <Svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        <Path d={pathData} fill="#9B59B6" stroke="#333" strokeWidth="1" opacity="0.8" />
        <Line x1="0" y1={height/2} x2={width} y2={height/2} stroke="#666" strokeWidth="1" strokeDasharray="3,3" />
        <SvgText x={width/2} y="15" fontSize="12" textAnchor="middle" fill="#333" fontWeight="bold">
          Square Thread
        </SvgText>
        <SvgText x={width/2} y={height - 5} fontSize="10" textAnchor="middle" fill="#666">
          90° Square Profile
        </SvgText>
      </Svg>
    </View>
  );
};

// Pipe Thread (NPT)
export const PipeThreadGraphic = ({ width = 200, height = 100 }) => {
  const threadHeight = 17;
  const threadCount = 6;
  const threadWidth = width / threadCount;
  
  // Tapered pipe thread - gets slightly smaller
  let pathData = '';
  for (let i = 0; i < threadCount; i++) {
    const x = i * threadWidth;
    const nextX = (i + 1) * threadWidth;
    const taper = i * 0.8; // Gradual taper
    
    pathData += `M ${x} ${height/2 - threadHeight/2 + taper} `;
    pathData += `L ${x + threadWidth/3} ${height/2 + taper} `;
    pathData += `L ${x + 2*threadWidth/3} ${height/2 + taper} `;
    pathData += `L ${nextX} ${height/2 - threadHeight/2 + taper} `;
    pathData += `L ${nextX} ${height/2 + threadHeight/2 + taper} `;
    pathData += `L ${x + 2*threadWidth/3} ${height/2 + taper} `;
    pathData += `L ${x + threadWidth/3} ${height/2 + taper} `;
    pathData += `L ${x} ${height/2 + threadHeight/2 + taper} Z `;
  }
  
  return (
    <View style={styles.container}>
      <Svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        <Path d={pathData} fill="#E67E22" stroke="#333" strokeWidth="1" opacity="0.8" />
        <Line x1="0" y1={height/2} x2={width} y2={height/2 + threadCount * 0.8} stroke="#666" strokeWidth="1" strokeDasharray="3,3" />
        <SvgText x={width/2} y="15" fontSize="12" textAnchor="middle" fill="#333" fontWeight="bold">
          Pipe Thread (NPT)
        </SvgText>
        <SvgText x={width/2} y={height - 5} fontSize="10" textAnchor="middle" fill="#666">
          Tapered 60° Profile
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

export default {
  BSPPThreadGraphic,
  ButtressThreadGraphic,
  TrapezoidalThreadGraphic,
  KnuckleThreadGraphic,
  SquareThreadGraphic,
  PipeThreadGraphic,
};