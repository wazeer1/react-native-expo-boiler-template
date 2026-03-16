# 🚀 Advanced PDF Editor / Indian Marketplace Boilerplate

A high-featured React Native Expo Boilerplate tailored for an Indian Marketplace, packed with modern tools and architectural best practices.

## 🌟 Project Overview

This project is built on top of a robust, modern ecosystem to ensure performance, scalability, and developer experience.

**Core Tech Stack:**
- **Framework:** Expo SDK `~54.0.31`
- **Engine:** React Native `0.81.5`
- **Styling:** NativeWind `^4.2.2` (Tailwind CSS for React Native)
- **State Management:** Redux Toolkit (RTK) `^2.11.2` & Zustand `^5.0.11`
- **Data Fetching:** TanStack React Query `^5.90.21` & RTK Query
- **Routing:** Expo Router `~6.0.21`

---

## 📂 Folder Architecture

The `src/` directory is organized systematically to separate concerns:

```mermaid
graph TD
    A[src/] --> B[api/]
    A --> C[features/]
    A --> D[store/]
    A --> E[utils/]
    A --> F[constants/]
    A --> G[components/]
    A --> H[app/]
```

- **`api/`**: Contains the Axios `baseApi` configuration, interceptors, and endpoints for data fetching.
- **`features/`**: Domain-specific logic, containing Redux slices (e.g., `authSlice.ts`) and feature-bound hooks.
- **`store/`**: Global state configuration (`configureStore`), integrating Redux Persist and combining reducers.
- **`utils/`**: Reusable utility functions grouped by categories (formatters, validators, device scaling).
- **`constants/`**: Design tokens, including standardized `Colors.ts` and `Typography.ts`.

---

## 🎨 Design System (Design Tokens)

### Variable Colors (Light/Dark Context)

| Variable Name | Light Hex   | Dark Hex    | Usage Context |
| ------------- | ----------- | ----------- | ------------- |
| `primary`     | `#007AFF`   | `#007AFF`   | Brand Highlights, Primary Buttons |
| `secondary`   | `#5856D6`   | `#5856D6`   | Secondary Accents |
| `success`     | `#34C759`   | `#34C759`   | Success States, Badges |
| `background`  | `#FFFFFF`   | `#000000`   | Main App Background |
| `surface`     | `#F9F9F9`   | `#1C1C1E`   | Cards, Secondary Sections |
| `text`        | `#000000`   | `#FFFFFF`   | Primary Text |
| `border`      | `#E5E5EA`   | `#38383A`   | Outline, Dividers |

### Typography

| Element      | Size (px) | Weight |
| ------------ | --------- | ------ |
| `small`      | 12        | Normal |
| `medium`     | 16        | Normal |
| `large`      | 20        | Normal |
| `xlarge`     | 24        | Bold   |
| `header`     | 24        | Bold   |
| `body`       | 16        | Normal |

---

## 🧩 Component Library & Usage

The `src/components/` directory uses an Atomic approach, split into `ui`, `forms`, and `shared`.

### 1. Button (UI Atom)
Props typically include `title`, `onPress`, `variant` (primary, secondary, outline), and standard `TouchableOpacity` props.
```tsx
import { Button } from '@/components/ui/Button';

<Button 
  title="Add to Cart"
  onPress={() => addToCart(item.id)}
  variant="primary"
/>
```

### 2. TextInput (Form Molecule)
A controlled or uncontrolled input standardizing NativeWind styles, supporting `placeholder`, `keyboardType`, and standard `RNTextInputProps`.
```tsx
import { TextInput } from '@/components/forms/TextInput';

<TextInput 
  placeholder="Enter your phone number"
  keyboardType="phone-pad"
  onChangeText={setPhone}
  value={phone}
/>
```

### 3. ScreenWrapper (Shared Organism)
Wraps screens securely within safe areas and applies the active theme's background color.
```tsx
import { ScreenWrapper } from '@/components/shared/ScreenWrapper';

<ScreenWrapper>
  <ScrollView>
    {/* Page Content */}
  </ScrollView>
</ScreenWrapper>
```

---

## 🔄 State Management & Data Fetching

We use Redux Toolkit backed by Redux Persist for global state and hydration, while Axios handles base network queries.

### 1. Creating a Slice (e.g., Auth)
```typescript
// src/features/auth/authSlice.ts
import { createSlice } from '@reduxjs/toolkit';

export const authSlice = createSlice({
  name: 'auth',
  initialState: { userToken: null },
  reducers: {
    setToken: (state, action) => { state.userToken = action.payload; },
    logout: (state) => { state.userToken = null; }
  }
});
export const { setToken, logout } = authSlice.actions;
export default authSlice.reducer;
```

### 2. Base API Configuration (RTK/Axios)
The `baseApi.ts` file establishes Axios instances with auto token injection and 401 unauthenticated redirect logic.
```typescript
// src/api/baseApi.ts
export const baseApi = axios.create({ baseURL: 'https://api.yourdomain.com/v1' });

baseApi.interceptors.request.use((config) => {
  const token = store.getState().auth.userToken;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});
```

### 3. Accessing Global State
```tsx
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/store/rootReducer';
import { logout } from '@/features/auth/authSlice';

const userToken = useSelector((state: RootState) => state.auth.userToken);
const dispatch = useDispatch();

const handleLogout = () => dispatch(logout());
```

---

## 🛠 Reusable Function Registry

Located in `src/utils/`, these helper functions centralize logic.

| Category | Function Name | Arguments | Expected Output |
| :--- | :--- | :--- | :--- |
| **Formatting** | `formatIndianRupee` | `(amount: number)` | `₹1,500.00` |
| **Formatting** | `calculateDiscountPercentage`| `(original: number, current: number)`| `20%` |
| **Calculation** | `getDistanceInKm` | `(lat1, lon1, lat2, lon2)` | `14.52` |
| **Validation** | `validateGSTIN` | `(gstNumber: string)` | `true` or `false` |
| **Device** | `scale` | `(size: number)` | Scaled `size` based on screen width |
| **Device** | `verticalScale` | `(size: number)` | Scaled `size` based on screen height|

---

## 🧭 Navigation & Routing

Routing is managed seamlessly via **Expo Router** using filesystem-based routes in the `app/` directory.

```mermaid
graph LR
    Root[_layout.tsx] --> Index[index.tsx (Splash)]
    Root --> Auth[(auth) Group]
    Root --> Tabs[(tabs) Group]
    Auth --> Login[login.tsx (Public)]
    Tabs --> Home[home.tsx (Protected)]
```

- **`(auth)`**: Public-facing routes isolated for onboarding, authentication, and login.
- **`(tabs)`**: The protected core application context, available only upon successful authorization.

---

## 🚀 Setup & Build Guide

Follow these commands to get your local environment up and running.

**1. Initial Installation**
```bash
npm install
# or
yarn install
```

**2. Environment Variables (.env)**
Ensure a `.env` file exists at the root block:
```bash
EXPO_PUBLIC_API_URL=https://api.yourdomain.com/v1
```

**3. Running the Dev Client**
```bash
npx expo start -c   # Starts the metro bundler and clears cache
npx expo start      # Normal start
```

**4. Running Android Gradlew Builds (Local Build)**
If testing Native modules locally:
```bash
cd android
./gradlew clean
./gradlew assembleDebug
```

---

## 🛠 Scaffolding & CLI Usage

This boilerplate includes an interactive setup CLI allowing you to configure Navigation bindings, State Management wireups, and environment files right after cloning or creating a new project from it.

### Running the Scaffolder

```bash
npm run create-project
```

**The CLI will ask you to:**
1. Select one of the 4 native-optimized Bottom Tab layouts (Classic, FAB Center, Floating Island, Animated Slider).
2. Choose between Redux Toolkit or Zustand for global state management wireups.
3. Provide your Local Dev Server API URL for dynamic `.env` and `src/api/baseApi.ts` file generation.
4. Optionally initialize your git repository and create your first foundational commit.
5. The CLI will also run a health check via `npx expo-doctor`.

---

## 🚀 Post-Scaffold Checklist

Once `npm run create-project` confirms a successful setup, make sure to cross-check these items based on your CLI selections:
- [ ] Update your Firebase or Supabase configurations if Auth is heavily utilized.
- [ ] Check `src/app/_layout.tsx` for any State Management TODO blocks if you selected Redux (you'll need to manually install `react-redux` and hook the Provider up).
- [ ] Review `.env` to verify your `EXPO_PUBLIC_API_URL` is pointing to the correct staging/dev host.
- [ ] Add or change your mobile app icons in the `/assets` directory and rebuild with EAS.
- [ ] Read through `src/app/(tabs)/_layout.tsx` to familiarize yourself with the generated active Navigator variant logic.
