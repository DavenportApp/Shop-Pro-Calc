# Drill Chart Reference Mobile App

A comprehensive mobile app for drill chart references, thread charts, and materials information. Built with React Native and Expo for cross-platform compatibility on Android and iOS.

## Features

### Core Features
- **Drill Size Charts**: Number, fractional (up to 2"), and metric (up to 50mm) drill sizes with decimal and metric conversions
- **Comprehensive Thread Charts**: 12 thread types covering 203+ thread specifications
  - Metric, Metric Fine, UNC, UNF
  - NPT, NPTF (National Pipe Thread)
  - BSP, BSPT (British Standard Pipe)
  - BSW, BSF (British Standard Whitworth/Fine)
  - PG (Cable Gland), ACME (Power Transmission)
- **Roll Tap Drill Sizes**: Complete specifications for both cutting taps and forming/roll taps
- **Calculated Pitch Diameter**: Real-time pitch diameter calculations displayed for all thread types
- **Custom Thread Calculator**: Calculate specifications for any custom thread
  - Supports all thread types (UNC/UNF, Metric, NPT, BSP, BSW, ACME)
  - Calculates Major Ø, Pitch Ø, Minor Ø, Thread Depth
  - Provides both tap drill and roll tap drill sizes
  - Automatic inch/metric conversions
- **Materials Reference**: Comprehensive database of materials with cutting parameters, drill types, and lubrication recommendations
- **Smart Search**: Cross-category search with ±0.003" tolerance for drill sizes
- **Cross-Platform**: Runs on Android, iOS, and Web browsers

## Prerequisites

Before running this app, make sure you have the following installed:

- [Node.js](https://nodejs.org/) (version 16 or later)
- [Expo CLI](https://docs.expo.dev/get-started/installation/)
- [Expo Go app](https://expo.dev/client) on your mobile device (for testing)

## Installation

1. Install Node.js from https://nodejs.org/
2. Install Expo CLI globally:
   ```bash
   npm install -g expo-cli
   ```
3. Clone or download this project
4. Navigate to the project directory
5. Install dependencies:
   ```bash
   npm install
   ```

## Running the App

1. Start the development server:
   ```bash
   npm start
   ```
   or
   ```bash
   expo start
   ```

2. Use one of the following methods to run the app:
   
   ### On Your Laptop/Computer (Web Browser):
   - Press `w` in the terminal, or
   - Open your web browser and go to `http://localhost:19006`
   - The app will run directly in your browser with full functionality
   
   ### On Your Mobile Phone:
   - Install the Expo Go app from your app store
   - Scan the QR code displayed in the terminal or browser
   
   ### On Simulators/Emulators:
   - **iOS Simulator**: Press `i` in the terminal (requires Xcode on macOS)
   - **Android Emulator**: Press `a` in the terminal (requires Android Studio)

## Web/Laptop Features

When running on a laptop browser, the app includes:
- **Responsive Design**: Automatically adapts to larger screens
- **Desktop-Optimized Layout**: Better use of screen real estate
- **Full Functionality**: All features work identically to mobile
- **Keyboard Navigation**: Use tab and arrow keys for navigation
- **Print Support**: Print charts and reference tables
- **Bookmark Support**: Bookmark specific sections

## Project Structure

```
├── App.js                 # Main app component with navigation
├── package.json           # Dependencies and scripts
├── app.json              # Expo configuration
├── babel.config.js       # Babel configuration
├── assets/               # Images and icons
├── src/
│   ├── components/       # Reusable components
│   ├── data/            # Data files
│   │   ├── drillSizes.js    # Drill size data
│   │   ├── materials.js     # Materials and cutting parameters
│   │   └── threadCharts.js  # Thread specifications
│   └── screens/         # App screens
│       ├── DrillSizesScreen.js
│       ├── MaterialsScreen.js
│       └── ThreadChartsScreen.js
```

## Building for Production

### Android APK
```bash
expo build:android
```

### iOS App
```bash
expo build:ios
```

Note: Building for iOS requires an Apple Developer account.

## Publishing Updates

To publish updates to the app:
```bash
expo publish
```

## Technical Specifications

### Thread Calculation Formulas

The app uses industry-standard formulas for thread calculations:

#### Unified Threads (UNC/UNF/NPT/BSP/BSW/ACME)
- **Pitch Diameter**: Major Ø - (0.6495 / TPI)
- **Minor Diameter**: Major Ø - (2 × 0.6134 / TPI)
- **Thread Depth**: 0.6495 / TPI
- **Tap Drill (75% thread)**: Major Ø - (0.75 / TPI)
- **Roll Tap Drill**: Major Ø - (0.2 / TPI)

#### Metric Threads
- **Pitch Diameter**: Major Ø - (0.6495 × Pitch)
- **Minor Diameter**: Major Ø - (2 × 0.6134 × Pitch)
- **Thread Depth**: 0.6134 × Pitch
- **Tap Drill**: Major Ø - Pitch
- **Roll Tap Drill**: Major Ø - (0.2 × Pitch)

These formulas conform to ANSI/ASME B1.1 (Unified) and ISO 68-1 (Metric) standards.

## Data Sources

The drill and thread data in this app is based on standard engineering references including:
- ANSI/ASME B1.1 (Unified Inch Screw Threads)
- ISO 68-1 (ISO General Purpose Screw Threads)
- ANSI/ASME B1.20.1 (Pipe Threads)
- BS 84 (British Standard Whitworth)

Data is provided for informational purposes. Always verify critical dimensions and specifications with authoritative sources for production work.

## License

This project is open source and available under the MIT License.

## Contributing

Contributions are welcome! Please feel free to submit pull requests or open issues for bugs and feature requests.

## Support

For questions or support, please open an issue in the project repository.