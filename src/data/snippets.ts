export interface Snippet {
  id: string;
  title: string;
  description: string;
  code: string;
  language: string;
  tags?: string[];
}

export const snippets: Snippet[] = [
  {
    id: "s1",
    title: "useLocalStorage Hook",
    description: "Persist state to localStorage with automatic JSON serialization/deserialization.",
    language: "typescript",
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
];
