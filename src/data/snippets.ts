export interface Snippet {
  id: string;
  title: string;
  description: string;
  code: string;
  language: string;
  category: string;
  tags?: string[];
}

export const snippets: Snippet[] = [
  {
    id: "s1",
    title: "useLocalStorage Hook",
    description: "Persist state to localStorage with automatic JSON serialization/deserialization.",
    language: "typescript",
    category: "Hooks",
    tags: ["React", "Hooks", "Browser"],
    code: `import { useState, useEffect } from "react";

function useLocalStorage<T>(key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<T>(() => {
    if (typeof window === "undefined") return initialValue;
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch {
      return initialValue;
    }
  });

  const setValue = (value: T | ((val: T) => T)) => {
    try {
      const valueToStore =
        value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error(error);
    }
  };

  return [storedValue, setValue] as const;
}

export default useLocalStorage;`,
  },
  {
    id: "s2",
    title: "useDebounce Hook",
    description: "Debounce any value — great for search inputs to reduce API calls.",
    language: "typescript",
    category: "Hooks",
    tags: ["React", "Hooks", "Performance"],
    code: `import { useState, useEffect } from "react";

function useDebounce<T>(value: T, delay: number = 500): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}

export default useDebounce;`,
  },
  {
    id: "s3",
    title: "Fetch with Error Handling",
    description: "A typed fetch wrapper with timeout, error handling, and abort support.",
    language: "typescript",
    category: "Hooks",
    tags: ["TypeScript", "Async", "API"],
    code: `async function fetchData<T>(url: string, options?: RequestInit): Promise<T> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 8000);

  try {
    const res = await fetch(url, {
      ...options,
      signal: controller.signal,
      headers: { "Content-Type": "application/json", ...options?.headers },
    });

    if (!res.ok) {
      throw new Error(\`HTTP \${res.status}: \${res.statusText}\`);
    }

    return res.json() as Promise<T>;
  } finally {
    clearTimeout(timeoutId);
  }
}`,
  },
  {
    id: "s4",
    title: "Next.js Server Action",
    description: "A type-safe Server Action for form submission with Zod validation.",
    language: "typescript",
    category: "Hooks",
    tags: ["Next.js", "Server Actions", "Zod"],
    code: `"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";

const schema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email"),
});

export async function createUser(formData: FormData) {
  const parsed = schema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
  });

  if (!parsed.success) {
    return { error: parsed.error.flatten().fieldErrors };
  }

  // await db.user.create({ data: parsed.data });
  revalidatePath("/users");
  return { success: true };
}`,
  },
  {
    id: "s5",
    title: "Zustand Store",
    description: "A simple Zustand store for global state management in React/Next.js.",
    language: "typescript",
    category: "Hooks",
    tags: ["Zustand", "State Management"],
    code: `import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";

interface CartItem {
  id: string;
  name: string;
  price: number;
  qty: number;
}

interface CartStore {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
  total: () => number;
}

export const useCartStore = create<CartStore>()(
  devtools(
    persist(
      (set, get) => ({
        items: [],
        addItem: (item) =>
          set((state) => ({ items: [...state.items, item] })),
        removeItem: (id) =>
          set((state) => ({ items: state.items.filter((i) => i.id !== id) })),
        clearCart: () => set({ items: [] }),
        total: () => get().items.reduce((sum, i) => sum + i.price * i.qty, 0),
      }),
      { name: "cart-storage" }
    )
  )
);`,
  },
  {
    id: "s6",
    title: "React Context + Reducer",
    description: "Type-safe React Context using useReducer for predictable state transitions.",
    language: "typescript",
    category: "Hooks",
    tags: ["React", "Context", "useReducer"],
    code: `import { createContext, useContext, useReducer, ReactNode } from "react";

type State = { count: number };
type Action = { type: "INCREMENT" } | { type: "DECREMENT" } | { type: "RESET" };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "INCREMENT": return { count: state.count + 1 };
    case "DECREMENT": return { count: state.count - 1 };
    case "RESET":     return { count: 0 };
    default: return state;
  }
}

const CounterCtx = createContext<{ state: State; dispatch: React.Dispatch<Action> } | null>(null);

export function CounterProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, { count: 0 });
  return <CounterCtx.Provider value={{ state, dispatch }}>{children}</CounterCtx.Provider>;
}

export function useCounter() {
  const ctx = useContext(CounterCtx);
  if (!ctx) throw new Error("useCounter must be used within CounterProvider");
  return ctx;
}`,
  },
  {
    id: "s7",
    title: "1️⃣ Store Setup & Slice (Complete CRUD)",
    description: "The complete Redux Toolkit setup including configureStore and createSlice with full CRUD operations.",
    language: "javascript",
    category: "Slices",
    tags: ["Redux", "Toolkit", "Store"],
    code: `// 1. Store Setup (store.js)
import { configureStore } from "@reduxjs/toolkit"
import usersReducer from "./usersSlice"

export const store = configureStore({
  reducer: { users: usersReducer } // "users" will be the name of the state
})

// 2. Create Slice (usersSlice.js)
import { createSlice } from "@reduxjs/toolkit"

const initialState = { users: [] }

const usersSlice = createSlice({
  name: "users",
  initialState,
  reducers: {
    // CREATE
    addUser: (state, action) => {
      state.users.push(action.payload)
    },
    // READ (Set)
    setUsers: (state, action) => {
      state.users = action.payload
    },
    // UPDATE
    updateUser: (state, action) => {
      const updatedUser = action.payload
      const index = state.users.findIndex(user => user.id === updatedUser.id)
      if (index !== -1) { state.users[index] = updatedUser }
    },
    // DELETE
    deleteUser: (state, action) => {
      state.users = state.users.filter(user => user.id !== action.payload)
    }
  }
})

export const { addUser, setUsers, updateUser, deleteUser } = usersSlice.actions
export default usersSlice.reducer`
  },
  {
    id: "s8",
    title: "2️⃣ Redux Usage (UI)",
    description: "Dispatching actions and retrieving state from inside your React Components.",
    language: "jsx",
    category: "Slices",
    tags: ["Redux", "React", "useSelector"],
    code: `import { useSelector, useDispatch } from "react-redux"
import { deleteUser } from "./usersSlice"

export function UsersList() {
  // useSelector reads data from Redux state (state.users.users)
  const users = useSelector((state) => state.users.users)
  const dispatch = useDispatch()

  return (
    <div>
      {users.map((user) => (
        <div key={user.id}>
          <p>{user.name}</p>
          <button onClick={() => dispatch(deleteUser(user.id))}>Delete</button>
        </div>
      ))}
    </div>
  )
}`
  },
  {
    id: "s9",
    title: "1️⃣ React Query Setup Provider",
    description: "Wraps your whole React app so that React Query can manage caching and API requests globally.",
    language: "jsx",
    category: "React Query",
    tags: ["React Query", "Provider"],
    code: `// 1. Install TanStack Query
// npm install @tanstack/react-query

// 2. Setup Query Client Provider (main.jsx or index.jsx)
import React from "react"
import ReactDOM from "react-dom/client"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import App from "./App"

const queryClient = new QueryClient()

ReactDOM.createRoot(document.getElementById("root")).render(
  <QueryClientProvider client={queryClient}>
    <App />
  </QueryClientProvider>
)`
  },
  {
    id: "s10",
    title: "2️⃣ React Query READ (Fetch Items)",
    description: "Using useQuery to fetch, cache, and manage loading state.",
    language: "jsx",
    category: "React Query",
    tags: ["useQuery", "Fetch"],
    code: `import { useQuery } from "@tanstack/react-query"

const fetchUsers = async () => {
  const response = await fetch("https://jsonplaceholder.typicode.com/users")
  return response.json()
}

export default function UsersList() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["users"],
    queryFn: fetchUsers
  })

  if (isLoading) return <p>Loading...</p>
  if (error) return <p>Error loading users</p>

  return (
    <div>
      {data.map((user) => (
        <p key={user.id}>{user.name}</p>
      ))}
    </div>
  )
}`
  },
  {
    id: "s11",
    title: "3️⃣ React Query CREATE (Add Item)",
    description: "Using useMutation to POST data and automatically refresh cached queries on success.",
    language: "jsx",
    category: "React Query",
    tags: ["useMutation", "POST"],
    code: `import { useMutation, useQueryClient } from "@tanstack/react-query"

const createUser = async (newUser) => {
  const response = await fetch("https://jsonplaceholder.typicode.com/users", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newUser)
  })
  return response.json()
}

export default function AddUser() {
  const queryClient = useQueryClient()
  const mutation = useMutation({
    mutationFn: createUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] })
    }
  })

  const handleAddUser = () => {
    mutation.mutate({ name: "Akash", email: "akash@gmail.com" })
  }

  return <button onClick={handleAddUser}>Add User</button>
}`
  },
  {
    id: "s12",
    title: "4️⃣ React Query UPDATE Item",
    description: "Using useMutation to PUT/PATCH external data.",
    language: "jsx",
    category: "React Query",
    tags: ["useMutation", "PUT"],
    code: `import { useMutation, useQueryClient } from "@tanstack/react-query"

const updateUser = async (user) => {
  const response = await fetch(\`https://jsonplaceholder.typicode.com/users/\${user.id}\`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user)
  })
  return response.json()
}

export default function UpdateUser() {
  const queryClient = useQueryClient()
  const mutation = useMutation({
    mutationFn: updateUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] })
    }
  })

  const handleUpdate = () => {
    mutation.mutate({ id: 1, name: "Akash Dutta" })
  }

  return <button onClick={handleUpdate}>Update User</button>
}`
  },
  {
    id: "s13",
    title: "5️⃣ React Query DELETE Item",
    description: "Using useMutation to DELETE external data and trigger a list refetch.",
    language: "jsx",
    category: "React Query",
    tags: ["useMutation", "DELETE"],
    code: `import { useMutation, useQueryClient } from "@tanstack/react-query"

const deleteUser = async (id) => {
  await fetch(\`https://jsonplaceholder.typicode.com/users/\${id}\`, {
    method: "DELETE"
  })
  return id
}

export default function DeleteUser() {
  const queryClient = useQueryClient()
  const mutation = useMutation({
    mutationFn: deleteUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] })
    }
  })

  return <button onClick={() => mutation.mutate(1)}>Delete User</button>
}`
  },
  {
    id: "s14",
    title: "1️⃣ Basic Middleware",
    description: "This example logs every request and is placed in middleware.js at the root of the project.",
    language: "javascript",
    category: "Middleware",
    tags: ["Next.js", "Logging"],
    code: `// middleware.js
import { NextResponse } from "next/server"

// middleware function runs on every request
export function middleware(request) {
  // request.nextUrl contains information about the URL
  console.log("User visited:", request.nextUrl.pathname)

  // NextResponse.next() allows the request to continue
  return NextResponse.next()
}`
  },
  {
    id: "s15",
    title: "2️⃣ Auth Middleware (Protected Routes)",
    description: "This example blocks users and redirects them to login if they are not authenticated.",
    language: "javascript",
    category: "Middleware",
    tags: ["Next.js", "Auth"],
    code: `// middleware.js
import { NextResponse } from "next/server"

export function middleware(request) {
  // get token from cookies
  const token = request.cookies.get("token")

  // if token does not exist
  if (!token) {
    // redirect user to login page
    return NextResponse.redirect(new URL("/login", request.url))
  }

  // if token exists allow request
  return NextResponse.next()
}

// matcher tells Next.js which routes use this middleware
export const config = {
  matcher: ["/dashboard/:path*"]
}`
  },
  {
    id: "s16",
    title: "3️⃣ Role Based Access Middleware",
    description: "This example checks admin access before loading the next route.",
    language: "javascript",
    category: "Middleware",
    tags: ["Next.js", "Roles"],
    code: `import { NextResponse } from "next/server"

export function middleware(request) {
  // read user role from cookies
  const role = request.cookies.get("role")

  // if user is not admin
  if (role !== "admin") {
    // redirect to home page
    return NextResponse.redirect(new URL("/", request.url))
  }

  return NextResponse.next()
}`
  }
];
