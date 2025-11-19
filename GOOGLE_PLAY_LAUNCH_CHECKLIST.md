# Google Play Launch Checklist

## Prerequisites
- [ ] Google Play Developer Account ($25 USD one-time fee)
- [ ] Gmail account for developer console access

---

## 1. Prepare App Assets & Metadata

### Required Graphics
- [ ] **App Icon** (512×512 PNG)
  - High-resolution icon with drill/thread imagery
  - No transparency, full bleed
  
- [ ] **Feature Graphic** (1024×500 PNG)
  - Banner image for store listing
  - Showcases app purpose/features
  
- [ ] **Screenshots** (minimum 2, maximum 8)
  - Phone screenshots (at least 2)
  - Tablet screenshots (optional but recommended)
  - Show key features: Thread Charts, Drill Sizes, Materials, Speeds & Feeds

### Store Listing Text
- [ ] **App Name** (30 characters max)
  - Current: "Drill Chart Reference"
  
- [ ] **Short Description** (80 characters max)
  - Example: "Comprehensive drilling & threading reference for machinists and engineers"
  
- [ ] **Full Description** (4000 characters max)
  - Detailed description of features
  - Benefits for users
  - List of included reference data
  
- [ ] **What's New** section for version 1.0.0
  - Initial release description

### Legal Requirements
- [ ] **Privacy Policy** (URL required)
  - Can be simple if no data collection
  - Can host on GitHub Pages or your website

---

## 2. Configure App Settings

- [ ] Update `app.json` with Android package name
  - Package: `com.davebryan.drillchartreference` (or your preferred name)
  
- [ ] Add Android permissions if needed
  - Current app doesn't require special permissions
  
- [ ] Set version number and build number
  - Version: 1.0.0
  - Build: 1
  
- [ ] Configure app icons
  - Icon: 512×512 PNG
  - Adaptive icon for Android

---

## 3. Test App Thoroughly

### Feature Testing
- [ ] Thread Charts
  - All thread types (Metric, UNC, UNF, NPT, BSP, etc.)
  - Custom thread calculator
  - Thread profile images display correctly
  
- [ ] Drill Sizes
  - All size categories
  - Search functionality
  
- [ ] Materials Tab
  - Materials & Parameters data
  - Speeds & Feeds calculator
  - RPM calculations (Round/Hex/Square stock)
  
- [ ] Drill Types
  - All drill categories
  - Drill materials with depth/feed guidelines

### Device Testing
- [ ] Test on different Android versions (minimum API 21)
- [ ] Test on different screen sizes (phone & tablet)
- [ ] Test portrait and landscape orientations
- [ ] Check performance and responsiveness

### Bug Fixes
- [ ] Fix any crashes or errors found
- [ ] Verify all images load correctly
- [ ] Test all calculations are accurate

---

## 4. Build Production APK/AAB

- [ ] Install EAS CLI: `npm install -g eas-cli`
- [ ] Login to Expo account: `eas login`
- [ ] Configure EAS Build: `eas build:configure`
- [ ] Create production build: `eas build --platform android --profile production`
- [ ] Download the AAB file when build completes
- [ ] Test the production build on a real device

---

## 5. Create Google Play Developer Account

- [ ] Go to https://play.google.com/console
- [ ] Sign in with Google account
- [ ] Pay $25 one-time registration fee
- [ ] Complete account verification
- [ ] Accept Developer Distribution Agreement

---

## 6. Create App Listing in Play Console

### Store Presence
- [ ] App name: "Drill Chart Reference"
- [ ] Short description (80 chars)
- [ ] Full description (4000 chars)
- [ ] Upload app icon (512×512)
- [ ] Upload feature graphic (1024×500)
- [ ] Upload screenshots (2-8 images)

### Categorization
- [ ] Application type: App or Game → **App**
- [ ] Category: **Tools** or **Productivity**
- [ ] Tags (optional)

### Content Rating
- [ ] Complete content rating questionnaire
- [ ] Expected rating: **Everyone**

### Store Settings
- [ ] App availability: Available
- [ ] Countries: Select target countries
- [ ] Pricing: **Free**
- [ ] Ads: No ads (unless you add them)

### Privacy & Legal
- [ ] Privacy policy URL
- [ ] Target audience age groups
- [ ] Declare if app is designed for children

---

## 7. Upload AAB and Submit for Review

- [ ] Go to Release → Production
- [ ] Create new release
- [ ] Upload AAB file from EAS Build
- [ ] Set release name (e.g., "1.0.0")
- [ ] Add release notes for "What's new"
- [ ] Review release summary
- [ ] Click "Submit for review"

---

## 8. Monitor Review and Launch

- [ ] Wait for Google review (typically 1-7 days)
- [ ] Check email for review status updates
- [ ] Address any feedback from Google if app is rejected
- [ ] Once approved, app goes live automatically
- [ ] Test downloading app from Play Store
- [ ] Share Play Store link with users!

---

## Post-Launch

- [ ] Monitor app ratings and reviews
- [ ] Respond to user feedback
- [ ] Plan future updates based on user requests
- [ ] Track download statistics in Play Console

---

## Important Notes

**Package Name:** Once you publish, you CANNOT change the package name. Choose carefully!

**Testing:** Use Google Play's Internal Testing track before production release for safer testing.

**Timeline:** First-time reviews can take 3-7 days. Subsequent updates typically review faster.

**Rejection Reasons:** Common issues include:
- Privacy policy not accessible
- App crashes on launch
- Incomplete store listing
- Inappropriate content

---

## Resources

- **Google Play Console:** https://play.google.com/console
- **EAS Build Docs:** https://docs.expo.dev/build/introduction/
- **Play Store Guidelines:** https://play.google.com/about/developer-content-policy/
- **App Icon Generator:** https://www.appicon.co/ or https://easyappicon.com/

---

**Started:** [Add date when you begin]  
**Published:** [Add date when app goes live]  
**Play Store URL:** [Add URL once published]
