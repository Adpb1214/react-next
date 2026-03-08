"use client";

import Link from "next/link";
import CodeBlock from "@/components/CodeBlock";

const queryStructure = `src/
├── app/
│   ├── (dashboard)/
│   │   ├── users/
│   │   │   ├── page.tsx               # Users List Page (Renders UsersList)
│   │   │   ├── [id]/page.tsx          # User Detail Page 
│   │   │   └── create/page.tsx        # Create User Page
│   ├── layout.tsx                     # Root Layout (Includes QueryProvider)
│   └── page.tsx
├── providers/
│   └── QueryProvider.tsx              # QueryClientProvider wrapper
├── hooks/
│   ├── queries/                       # Data Fetching hooks (READ)
│   │   └── useUsers.ts                # e.g., useUsers, useUser(id)
│   └── mutations/                     # Data Modification hooks (CREATE, UPDATE, DELETE)
│       └── useUserMutations.ts        # e.g., useCreateUser, useDeleteUser, useUpdateUser
├── services/
│   └── api/
│       ├── axiosClient.ts             # Axios instance with interceptors
│       └── usersApi.ts                # API functions (getUsers, createUser, etc.)
├── features/
│   └── users/
│       └── components/                # Feature-specific components
│           ├── UsersList.tsx          # Uses useUsers() query hook
│           ├── UserForm.tsx           # Uses useUserMutations() hook
│           └── UserDetail.tsx         # Uses useUser(id) query hook
└── components/                        # Shared UI components
    ├── ui/
        └── Button.tsx
`;

export default function ReactQueryFolderStructure() {
  return (
    <main className="page-content">
      <div className="section-title">
        <h1>🚀 <span className="title-gradient">React Query Architecture</span></h1>
        <p>A clean, domain-driven structure for full CRUD apps using React Query (TanStack Query) & Next.js App Router.</p>
      </div>

      <div style={{ marginBottom: "2rem" }}>
        <CodeBlock code={queryStructure} language="bash" filename="Folder Structure" />
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
        <div className="card">
          <h2 style={{ fontSize: "1.2rem", marginBottom: "0.5rem" }}>1. Separation of Queries and Mutations (`hooks/`)</h2>
          <p style={{ color: "var(--text-secondary)", lineHeight: 1.6 }}>
            React Query logic is abstracted into custom hooks. <code>hooks/queries/</code> contains custom hooks wrapping <code>useQuery</code> for reading data, while 
            <code>hooks/mutations/</code> wraps <code>useMutation</code> for creating, updating, and deleting data. This encapsulates query keys, staleness times, and invalidations.
          </p>
        </div>

        <div className="card">
          <h2 style={{ fontSize: "1.2rem", marginBottom: "0.5rem" }}>2. Provider Setup (`providers/`)</h2>
          <p style={{ color: "var(--text-secondary)", lineHeight: 1.6 }}>
            You need a <code>QueryClientProvider</code> to provide the React Query context to your app. 
            <code>QueryProvider.tsx</code> is a Client Component that initializes the <code>QueryClient</code> and wraps the children. This is imported into the Root <code>layout.tsx</code>.
          </p>
        </div>

        <div className="card">
          <h2 style={{ fontSize: "1.2rem", marginBottom: "0.5rem" }}>3. Component & API Layer Separation</h2>
          <p style={{ color: "var(--text-secondary)", lineHeight: 1.6 }}>
            Similar to the Redux approach, actual API calls are made in the <code>services/api/</code> folder. Feature components (<code>features/users/components/</code>) don't fetch data directly; 
            they call the custom query/mutation hooks, resulting in a very clean UI layer completely decoupled from fetching logic.
          </p>
        </div>
      </div>
    </main>
  );
}
