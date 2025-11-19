# Custom Thread Calculator Implementation Plan

## Overview
Add a custom thread calculator feature that allows users to input thread specifications and get calculated values for major diameter, minor diameter, recommended drill size, and turned diameter for OD threads.

## Features to Implement

### 1. Custom Thread Input Form
- Thread Type Selection (Metric, UNC, UNF, NPT, ACME, etc.)
- Size/Diameter Input
- Pitch Input (for metric) or TPI (threads per inch) for imperial
- Thread Class/Tolerance Selection
- Internal vs External Thread Selection

### 2. Calculated Outputs
- **Major Diameter**: Largest diameter of thread
- **Minor Diameter**: Smallest diameter of thread (root diameter)
- **Pitch Diameter**: Effective diameter for thread engagement
- **Tap Drill Size**: Recommended drill size for internal threads
- **Turned Diameter**: Recommended starting diameter for external threads
- **Thread Depth**: Calculated thread depth
- **Percent Engagement**: Thread engagement percentage

### 3. Thread Calculation Formulas

#### Metric Threads (ISO 68-1)
```
Major Diameter (D) = Nominal Diameter
Minor Diameter = D - (2 × 5H/8)
5H = 0.61343 × P (where P = pitch)
Tap Drill = D - P
Thread Depth = 0.61343 × P
```

#### Unified Threads (UN/UNC/UNF)
```
Major Diameter (D) = Nominal Diameter
Minor Diameter = D - (2 × Basic Thread Depth)
Basic Thread Depth = 0.61343 / TPI
Tap Drill = D - (1.0825 / TPI)
Thread Depth = 0.61343 / TPI
```

#### NPT Threads
```
Major Diameter = Basic OD + 0.05714 × L1
Minor Diameter = Major Diameter - 0.8 / TPI
L1 = Length of engagement
Taper = 1:16 (0.0625 inch per inch)
```

#### ACME Threads
```
Major Diameter = Nominal Diameter
Minor Diameter = D - (2 × 0.5 × P)
Thread Depth = 0.5 × P
Tap Drill = D - P
```

### 4. Implementation Files Structure

#### New Components:
- `src/components/CustomThreadCalculator.js` - Main calculator component
- `src/components/ThreadFormulaDisplay.js` - Formula explanation component
- `src/utils/threadCalculations.js` - Calculation functions
- `src/data/threadStandards.js` - Thread standards and tolerances

#### Updated Files:
- Add "Custom Calculator" tab to main navigation
- Update thread charts to include calculated values
- Add formula references to existing thread data

### 5. UI/UX Design

#### Input Section:
```
┌─────────────────────────────────────┐
│ Thread Type: [Dropdown: Metric ▼]  │
│ Nominal Size: [Input: 10      ]mm  │
│ Pitch: [Input: 1.5    ]mm          │
│ Thread Class: [Dropdown: 6H ▼]     │
│ Application: [⚫Internal ⚪External] │
│                                     │
│ [Calculate Thread Values]           │
└─────────────────────────────────────┘
```

#### Results Section:
```
┌─────────────────────────────────────┐
│ Calculated Thread Dimensions        │
├─────────────────────────────────────┤
│ Major Diameter:     10.000mm        │
│ Pitch Diameter:      9.188mm        │
│ Minor Diameter:      8.376mm        │
│ Thread Depth:        0.920mm        │
│ Tap Drill Size:      8.5mm (#29)    │
│ Turned Diameter:    10.000mm        │
│ % Engagement:       75%              │
└─────────────────────────────────────┘
```

### 6. Enhanced Thread Charts

#### Add Calculated Columns:
- Form Tap Drill (calculated from thread geometry)
- Minor Diameter
- Major Diameter
- Thread Depth
- Percent Engagement

### 7. Development Phases

#### Phase 1: Basic Calculator (Week 1)
- Create CustomThreadCalculator component
- Implement Metric and UN thread calculations
- Add basic input form and results display
- Integrate into main navigation

#### Phase 2: Advanced Features (Week 2)
- Add NPT, ACME, and other thread types
- Implement thread class/tolerance calculations
- Add formula display and explanations
- Enhanced results with visual thread profile

#### Phase 3: Integration (Week 3)
- Update existing thread charts with calculated values
- Add form tap drill calculations to all charts
- Cross-reference with drill size database
- Performance optimization

### 8. Technical Considerations

#### Calculation Accuracy:
- Use high-precision decimal arithmetic
- Round results appropriately for machining
- Validate input ranges and constraints

#### Error Handling:
- Input validation for realistic thread sizes
- Warning for unusual thread specifications
- Fallback to standard values when calculations fail

#### Performance:
- Cache calculation results
- Optimize for mobile devices
- Lazy load complex calculations

### 9. Testing Strategy

#### Unit Tests:
- Test calculation formulas against known standards
- Validate edge cases and error conditions
- Cross-reference with industry handbooks

#### Integration Tests:
- Test with existing thread chart data
- Verify drill size recommendations
- Test across different thread types

#### User Testing:
- Validate with machinist feedback
- Test usability on mobile devices
- Verify calculation accuracy against real-world applications

### 10. Future Enhancements

#### Advanced Features:
- Thread gauge calculations
- Tolerance analysis
- Material-specific recommendations
- Imperial/Metric unit conversion
- Export calculations to PDF/CSV

#### Integration:
- Link to drill speed/feed calculators
- Material selection recommendations
- Tool selection guidance
- Cost estimation features

## Implementation Priority

1. **High Priority**: Basic thread calculator with Metric/UN threads
2. **Medium Priority**: NPT and ACME thread support
3. **Low Priority**: Advanced tolerancing and material integration

## Resource Requirements

- **Development Time**: 3-4 weeks for full implementation
- **Testing Time**: 1 week for validation and user testing
- **Documentation**: Technical formulas and user guide
- **Performance**: Optimize for mobile and web platforms

This plan provides a comprehensive roadmap for implementing a professional-grade custom thread calculator that will significantly enhance the value of your drill chart reference app for machinists and engineers.