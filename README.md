# F8 OpenHarmony

A comprehensive refactor and port of the classic **Facebook F8 2017** application to **OpenHarmony (RNOH)**.

This project demonstrates the migration of a complex, legacy React Native application (RN 0.44) to a modern React Native environment (RN 0.72.5) specifically optimized for the OpenHarmony ecosystem.

## Project Structure

The repository is divided into two primary environments:

- **oh-app**: The native OpenHarmony application project (entry module). It serves as the container and bridge for the React Native runtime.
- **rnoh-app**: The React Native application source code, refactored with TypeScript and modern state management.

## Key Features & Refactor Status

### Phase 1: Architecture & State Management (Completed)
- [x] Migrated Redux state flow from legacy JS to TypeScript.
- [x] Implemented core reducers: `user`, `config`.
- [x] Integrated `redux-thunk` for asynchronous actions.
- [x] Established unit testing suite for reducers and store configuration.

### Phase 2: UI Component Refactor (In Progress)
- [x] **F8 Branding**: Integrated the original 2017 blue/purple/yellow color palette.
- [x] **Typography**: Ported `F8Text` system with support for `Heading1-5` and `Paragraph`.
- [x] **Common Components**: Refactored `F8Header` and `F8Button` as functional components.
- [x] **Layout**: Implemented the classic F8 schedule list layout.
- [x] **Animations**: Ported the animated `LoginScreen` entry sequence.

### Phase 3: Function Pages (Completed)
- [x] **Login/Welcome**: Implemented the animated entry sequence and Redux login flow.
- [x] **Schedule List**: Data-driven list view with Day 1/Day 2 filtering.
- [x] **Session Details**: Full detail view with speaker info and "Add to Schedule" functionality.
- [x] **Maps & Info**: Integrated indoor maps (Street/Upper level) and information pages with location/directions.

### Phase 4: Personalization & Refinement (Completed)
- [x] **My F8**: Implemented bookmarked sessions view and schedule management.
- [x] **Notifications**: Integrated timeline-based notification view within Info tab.
- [x] **Sharing**: Added session sharing functionality using native Share API.
- [x] **Filter**: Implemented topic-based schedule filtering.
- [x] **Settings**: Added settings screen for account management and app info.

### Phase 5: Advanced Interactions (Completed)
- [x] **Rating**: Implemented session rating modal with star rating component.
- [x] **Videos**: Integrated video library with thumbnail previews and detail player view.

### Compatibility & Mocks (Development Mode)
To ensure rapid UI development and bypass complex native dependency configurations on OpenHarmony, the following modules are currently mocked:
- `react-native-safe-area-context` (Mocked with JS-based provider)
- `AsyncStorage` (Mocked with memory-based storage)

## Getting Started

### Prerequisites
- Node.js (>= 16)
- DevEco Studio (latest version for OpenHarmony development)
- OpenHarmony SDK (API 12)

### Installation

1. **Install React Native dependencies:**
   ```bash
   cd rnoh-app
   npm install
   ```

2. **Generate the Harmony Bundle:**
   ```bash
   npm run dev
   ```

3. **Sync to OpenHarmony Project:**
   The bundle is automatically generated in `rnoh-app/harmony/entry/src/main/resources/rawfile`. You must copy this to the `oh-app` equivalent directory before running in DevEco Studio.

## Contribution

This project is currently under active refactoring. Each phase requires verification on physical OpenHarmony hardware.

---
**Repository:** [http://gitea.ostc/csong/App-F8OpenHarmony](http://gitea.ostc/csong/App-F8OpenHarmony)

## License and Attribution

This project is licensed under the **Apache License 2.0**.

### Original Project Attribution:
This repository is a refactor and port of the original [F8 App 2017](https://github.com/fbsamples/f8app) developed by **Facebook, Inc.**

### Original Copyright Notice:
```text
Copyright 2016 Facebook, Inc.

You are hereby granted a non-exclusive, worldwide, royalty-free license to
use, copy, modify, and distribute this software in source code or binary
form for use in connection with the web services and APIs provided by
Facebook.
...
```

The refactored code and adaptations for OpenHarmony in this repository are provided under the Apache License 2.0, while the original logic and branding remain subject to the original Facebook license terms.


