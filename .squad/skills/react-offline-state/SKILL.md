# Skill: React Offline-First State Pattern

## What It Does
Implements offline-first state management in React using Zustand with LocalStorage persistence, enabling apps to work without internet connectivity.

## When to Use
- Apps requiring offline functionality
- Family/personal apps with intermittent connectivity
- State that should persist across browser sessions
- Lightweight state management without boilerplate

## Implementation Pattern

### 1. Store Setup (Zustand + Persist)

```typescript
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { DataType } from '../types';

interface StoreState {
  data: DataType | null;
  setData: (data: DataType) => void;
  clearData: () => void;
}

export const useStore = create<StoreState>()(
  persist(
    (set) => ({
      data: null,
      setData: (data) => set({ data }),
      clearData: () => set({ data: null }),
    }),
    {
      name: 'store-name-storage', // LocalStorage key
    }
  )
);
```

### 2. Component Usage

```typescript
import { useStore } from '../stores/yourStore';

const Component = () => {
  const { data, setData, clearData } = useStore();
  
  // State automatically syncs to LocalStorage
  // Available offline and persists across sessions
  
  return (
    <div>
      {data && <DisplayData data={data} />}
    </div>
  );
};
```

### 3. API Integration Pattern

```typescript
// Fetch from API and update store
const fetchData = async () => {
  try {
    const response = await apiClient.get('/endpoint');
    setData(response.data);
  } catch (error) {
    // Fallback to persisted data (already in state)
    console.error('Using offline data', error);
  }
};
```

## Benefits
- ✅ Works offline immediately (no IndexedDB complexity)
- ✅ Zero boilerplate (no Provider/Context setup)
- ✅ TypeScript support built-in
- ✅ Automatic serialization/deserialization
- ✅ Minimal bundle size (~1KB gzipped)

## Gotchas
- LocalStorage has ~5-10MB limit (fine for most apps)
- Only serializable data (no functions, Dates need conversion)
- Synchronous API (fine for small state)

## Related Files
- `client/src/stores/*.ts` - Example implementations
- `client/src/services/api.ts` - API client with offline fallback

## Tags
react, state-management, offline-first, zustand, localstorage, typescript
