"use client";

import Link from "next/link";
import CodeBlock from "@/components/CodeBlock";

const reduxStructure = `src/
├── app/
│   ├── (dashboard)/
│   │   ├── users/
│   │   │   ├── page.tsx               # Users List Page (Renders UsersList)
│   │   │   ├── [id]/page.tsx          # User Detail Page 
│   │   │   └── create/page.tsx        # Create User Page
│   ├── layout.tsx                     # Root Layout (Includes StoreProvider)
│   └── page.tsx
├── store/
│   ├── index.ts                       # configureStore setup
│   ├── hooks.ts                       # useAppDispatch, useAppSelector
│   └── StoreProvider.tsx              # Redux Provider wrapper
├── features/
│   └── users/
│       ├── usersSlice.ts              # Redux Toolkit Slice (State, Reducers, ExtraReducers)
│       ├── usersThunks.ts             # createAsyncThunk for API calls (CRUD ops)
│       ├── usersSelectors.ts          # State Selectors
│       └── components/                # Feature-specific components
│           ├── UsersList.tsx          # List Component
│           ├── UserForm.tsx           # Create/Edit Form
│           └── UserDeatil.tsx         # Detail View
├── services/
│   └── api/
│       ├── axiosClient.ts             # Axios instance with interceptors
│       └── usersApi.ts                # API functions (getUsers, createUser, etc.)
└── components/                        # Shared UI components
    ├── ui/
    │   ├── Button.tsx
    │   └── Input.tsx
    └── layout/
        └── Sidebar.tsx
`;

export default function ReduxFolderStructure() {
  return (
    <main className="page-content">
      <div className="section-title">
        <h1>🏗️ <span className="title-gradient">Redux Toolkit Architecture</span></h1>
        <p>A scalable, feature-based folder structure for full CRUD apps using Redux Toolkit & Next.js App Router.</p>
      </div>

      <div style={{ marginBottom: "2rem" }}>
        <CodeBlock code={reduxStructure} language="bash" filename="Folder Structure" />
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
        <div className="card">
          <h2 style={{ fontSize: "1.2rem", marginBottom: "0.5rem" }}>1. Feature-Driven Design (`features/`)</h2>
          <p style={{ color: "var(--text-secondary)", lineHeight: 1.6 }}>
            Instead of grouping by file type (e.g., all slices together, all components together), this structure groups files by <strong>feature</strong>. 
            The <code>features/users/</code> folder contains the Redux slice, async thunks, selectors, and components specific to the "Users" feature.
          </p>
        </div>

        <div className="card">
          <h2 style={{ fontSize: "1.2rem", marginBottom: "0.5rem" }}>2. Redux Store & Provider (`store/`)</h2>
          <p style={{ color: "var(--text-secondary)", lineHeight: 1.6 }}>
            The Central Redux store is configured in <code>store/index.ts</code>. We export typed hooks (<code>useAppDispatch</code>, <code>useAppSelector</code>) in <code>hooks.ts</code>.
            Because Next.js App Router defaults to Server Components, we create a <code>StoreProvider.tsx</code> Client Component to wrap the app in the Redux <code>Provider</code>.
          </p>
        </div>

        <div className="card">
          <h2 style={{ fontSize: "1.2rem", marginBottom: "0.5rem" }}>3. Data Fetching & API (`services/`)</h2>
          <p style={{ color: "var(--text-secondary)", lineHeight: 1.6 }}>
            API logic is kept separate from Redux. <code>usersApi.ts</code> contains plain async functions to fetch data using an configured Axios instance.
            These methods are then called from within <code>createAsyncThunk</code> inside the <code>usersThunks.ts</code> file.
          </p>
        </div>
      </div>
    </main>
  );
}
