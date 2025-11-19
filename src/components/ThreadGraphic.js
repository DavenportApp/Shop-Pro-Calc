import React from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, { 
  Path, 
  Line, 
  Text as SvgText, 
  G, 
  Defs, 
  Pattern, 
  Rect 
} from 'react-native-svg';

const ThreadGraphic = ({ threadType = 'metric', size = 'M10', pitch = '1.5', width = 200, height = 100 }) => {
  const drawMetricThread = () => {
    const threadHeight = 20;
    const threadCount = 6;
    const threadWidth = width / threadCount;
    
    let pathData = '';
    for (let i = 0; i < threadCount; i++) {
      const x = i * threadWidth;
      const nextX = (i + 1) * threadWidth;
      
      // Draw thread profile (simplified 60° metric thread)
      pathData += `M ${x} ${height/2 - threadHeight/2} `;
      pathData += `L ${x + threadWidth/4} ${height/2} `;
      pathData += `L ${x + 3*threadWidth/4} ${height/2} `;
      pathData += `L ${nextX} ${height/2 - threadHeight/2} `;
      pathData += `L ${nextX} ${height/2 + threadHeight/2} `;
      pathData += `L ${x + 3*threadWidth/4} ${height/2} `;
      pathData += `L ${x + threadWidth/4} ${height/2} `;
      pathData += `L ${x} ${height/2 + threadHeight/2} Z `;
    }
    
    return pathData;
  };

  const drawUNCThread = () => {
    const threadHeight = 18;
    const threadCount = 5;
    const threadWidth = width / threadCount;
    
    let pathData = '';
    for (let i = 0; i < threadCount; i++) {
      const x = i * threadWidth;
      const nextX = (i + 1) * threadWidth;
      
      // Draw thread profile (60° UNC thread, slightly different from metric)
      pathData += `M ${x} ${height/2 - threadHeight/2} `;
      pathData += `L ${x + threadWidth/3} ${height/2} `;
      pathData += `L ${x + 2*threadWidth/3} ${height/2} `;
      pathData += `L ${nextX} ${height/2 - threadHeight/2} `;
      pathData += `L ${nextX} ${height/2 + threadHeight/2} `;
      pathData += `L ${x + 2*threadWidth/3} ${height/2} `;
      pathData += `L ${x + threadWidth/3} ${height/2} `;
      pathData += `L ${x} ${height/2 + threadHeight/2} Z `;
    }
    
    return pathData;
  };

  const drawUNFThread = () => {
    const threadHeight = 15;
    const threadCount = 7; // Fine threads have more threads per inch
    const threadWidth = width / threadCount;
    
    let pathData = '';
    for (let i = 0; i < threadCount; i++) {
      const x = i * threadWidth;
      const nextX = (i + 1) * threadWidth;
      
      // Draw thread profile (60° UNF thread, finer pitch)
      pathData += `M ${x} ${height/2 - threadHeight/2} `;
      pathData += `L ${x + threadWidth/3} ${height/2} `;
      pathData += `L ${x + 2*threadWidth/3} ${height/2} `;
      pathData += `L ${nextX} ${height/2 - threadHeight/2} `;
      pathData += `L ${nextX} ${height/2 + threadHeight/2} `;
      pathData += `L ${x + 2*threadWidth/3} ${height/2} `;
      pathData += `L ${x + threadWidth/3} ${height/2} `;
      pathData += `L ${x} ${height/2 + threadHeight/2} Z `;
    }
    
    return pathData;
  };

  const getThreadPath = () => {
    switch (threadType) {
      case 'metric':
        return drawMetricThread();
      case 'unc':
        return drawUNCThread();
      case 'unf':
        return drawUNFThread();
      default:
        return drawMetricThread();
    }
  };

  const getThreadColor = () => {
    switch (threadType) {
      case 'metric':
        return '#007AFF';
      case 'unc':
        return '#34C759';
      case 'unf':
        return '#FF9500';
      default:
        return '#007AFF';
    }
  };

  return (
    <View style={styles.container}>
      <Svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        {/* Thread profile */}
        <Path
          d={getThreadPath()}
          fill={getThreadColor()}
          stroke="#333"
          strokeWidth="1"
          opacity="0.8"
        />
        
        {/* Center line */}
        <Line
          x1="0"
          y1={height/2}
          x2={width}
          y2={height/2}
          stroke="#666"
          strokeWidth="1"
          strokeDasharray="3,3"
        />
        
        {/* Thread designation */}
        <SvgText
          x={width/2}
          y="15"
          fontSize="12"
          textAnchor="middle"
          fill="#333"
          fontWeight="bold"
        >
          {size} {pitch && `× ${pitch}`}
        </SvgText>
        
        {/* Thread type label */}
        <SvgText
          x={width/2}
          y={height - 5}
          fontSize="10"
          textAnchor="middle"
          fill="#666"
        >
          {threadType.toUpperCase()} Thread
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

export default ThreadGraphic;