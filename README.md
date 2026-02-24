# App-RnMovieDemo (Movie App for HarmonyOS)

This project is a successful migration of Adrian Hajdin's high-quality [React Native Movie Application](https://github.com/adrianhajdin/react-native-movie-app) to the **OpenHarmony (HarmonyOS)** platform using RNOH.

## 🚀 Key Features (100% Implemented)
- **Home Screen**: Features a Trending Movies carousel (Deduplicated, hybrid data from Appwrite & TMDB) and a Latest Movies grid (3-column optimized layout).
- **Advanced Search**: Real-time movie search with debounce logic (500ms) and automated search hit tracking.
- **Movie Details**: High-fidelity reproduction of the original UI, including massive posters (550px), playback button overlay, and detailed stats (Budget, Revenue, Genres).
- **Cloud Favorites**: A fully functional "Save" system powered by **Appwrite Cloud**, allowing users to bookmark movies with persistent sync across sessions.
- **Zero-Latency Transitions**: Custom navigation architecture using absolute overlays to ensure smooth transitions between the list and detail views without black screens or reloading.
- **Profile Screen**: Clean user profile UI with JD avatar and Bootstrap-style menu navigation.

## 🛠 Tech Stack
- **Framework**: React Native for OpenHarmony (RNOH) 0.72.5
- **Backend**: Appwrite (JS SDK) for Analytics and Cloud Storage
- **Data Source**: TMDB API (v3)
- **Navigation**: Custom State-based Navigation (Bypassing native-plugin dependencies for maximum stability)
- **Styling**: Standard React Native StyleSheet (Converted from NativeWind/Tailwind)

## 📁 Project Structure
- **oh-app**: The native HarmonyOS container (HAP).
- **rnoh-app**: The React Native application source code.
- **react-native-movie-app**: The original reference source code.

## ⚙️ How to Run

### 1. Build the JS Bundle
```powershell
cd rnoh-app
npm install
npm run dev
```

### 2. Sync to HarmonyOS Container
The project is configured to bundle the JS into `oh-app/entry/src/main/resources/rawfile/bundle.harmony.js`.

### 3. Run via DevEco Studio
1. Open the `oh-app` folder in **DevEco Studio**.
2. Perform `File > Sync and Refresh Project`.
3. Run the `entry` module on a HarmonyOS NEXT device or simulator (API 20 recommended).

---

## 📝 Implementation Highlights
- **Bypassing Native Plugin Issues**: To avoid `UIManager` errors common in early HarmonyOS SDKs, this project implements a "Zero-Plugin" navigation pattern and uses the pure JS Appwrite SDK for persistence instead of native `AsyncStorage`.
- **Automatic Fallback**: The Trending section intelligently falls back to TMDB global trends if the Appwrite database is empty or unreachable.
- **Deduplication Engine**: Integrated a robust ID-based deduplication logic to ensure a clean UI even with redundant backend data.

For the full development history, see [MIGRATION_PLAN.md](./MIGRATION_PLAN.md).
