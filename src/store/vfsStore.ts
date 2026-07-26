// vfsStore.ts — Virtual File System with IndexedDB persistence
import { get, set, del, keys, createStore } from 'idb-keyval'
import { createContext, useContext, useEffect, useReducer, useCallback } from 'react'

// ── Types ──────────────────────────────────────────────────────────────────

export interface VFSNode {
  id: string
  name: string
  type: 'file' | 'folder'
  parentId: string | null
  content?: string    // Only for files
  createdAt: number
  updatedAt: number
}

export interface VFSState {
  nodes: Record<string, VFSNode>
  loaded: boolean
}

type VFSAction =
  | { type: 'LOAD'; nodes: Record<string, VFSNode> }
  | { type: 'CREATE'; node: VFSNode }
  | { type: 'UPDATE_CONTENT'; id: string; content: string }
  | { type: 'RENAME'; id: string; name: string }
  | { type: 'DELETE'; id: string }

// ── IDB store ──────────────────────────────────────────────────────────────

const idbStore = createStore('pymobile-vfs', 'nodes')

async function persist(node: VFSNode) {
  await set(node.id, node, idbStore)
}

async function remove(id: string) {
  await del(id, idbStore)
}

async function loadAll(): Promise<Record<string, VFSNode>> {
  const allKeys = await keys<string>(idbStore)
  const result: Record<string, VFSNode> = {}
  for (const k of allKeys) {
    const node = await get<VFSNode>(k, idbStore)
    if (node) result[k] = node
  }
  return result
}

// ── Default starter files ──────────────────────────────────────────────────

const DEFAULT_FILES: VFSNode[] = [
  {
    id: 'folder-examples',
    name: 'examples',
    type: 'folder',
    parentId: null,
    createdAt: Date.now(),
    updatedAt: Date.now(),
  },
  {
    id: 'file-hello',
    name: 'hello.py',
    type: 'file',
    parentId: null,
    content: `# Welcome to PyMobile IDE! 🐍
# Your mobile Python learning environment.
# Press ▶ Run (Run tab) to execute this code.

name = "Python"
version = 3.11
print(f"Hello from {name} {version}!")
print("Welcome to PyMobile IDE! 🚀")

# Try some math
import math

radius = 5
area = math.pi * radius ** 2
print(f"\\nCircle area (r={radius}): {area:.2f}")
print(f"Square root of 2: {math.sqrt(2):.6f}")

# Work with lists
fruits = ["apple", "banana", "cherry", "date", "elderberry"]
print(f"\\n🍎 Favorite fruits ({len(fruits)} total):")
for i, fruit in enumerate(fruits, 1):
    print(f"  {i}. {fruit.capitalize()}")

# String magic
words = "the quick brown fox jumps over the lazy dog"
unique = set(words.split())
print(f"\\n'{words}'")
print(f"  → {len(words.split())} words, {len(unique)} unique")
`,
    createdAt: Date.now(),
    updatedAt: Date.now(),
  },
  {
    id: 'file-numpy-demo',
    name: 'numpy_demo.py',
    type: 'file',
    parentId: null,
    content: `import numpy as np

print("=== NumPy Demo ===\\n")

# Create arrays
a = np.array([1, 2, 3, 4, 5])
b = np.linspace(0, 1, 6)
matrix = np.array([[1, 2, 3], [4, 5, 6], [7, 8, 9]])

print("Array a:", a)
print("Linspace:", b)
print("Matrix:\\n", matrix)

# Statistics
data = np.random.randint(10, 100, size=20)
print(f"\\n20 random values: {data}")
print(f"  Min: {data.min()}, Max: {data.max()}")
print(f"  Mean: {data.mean():.2f}, Std: {data.std():.2f}")
print(f"  Median: {np.median(data):.1f}")

# Matrix operations
print("\\nMatrix squared (m @ m):")
print(matrix @ matrix)
print("\\nTranspose:")
print(matrix.T)
`,
    createdAt: Date.now(),
    updatedAt: Date.now(),
  },
  {
    id: 'file-pandas-demo',
    name: 'pandas_demo.py',
    type: 'file',
    parentId: null,
    content: `import pandas as pd

print("=== Pandas Demo ===\\n")

# Create a DataFrame
data = {
    "name":   ["Alice", "Bob", "Carol", "Dave", "Eve"],
    "dept":   ["Engineering", "Marketing", "Engineering", "HR", "Engineering"],
    "salary": [85000, 72000, 91000, 68000, 95000],
    "yoe":    [5, 3, 8, 2, 10],
}
df = pd.DataFrame(data)

print("Full DataFrame:")
print(df.to_string(index=False))
print()

# Basic stats
print("Salary stats:")
print(f"  Average: £{df['salary'].mean():,.0f}")
print(f"  Highest: £{df['salary'].max():,} ({df.loc[df['salary'].idxmax(), 'name']})")
print(f"  Lowest:  £{df['salary'].min():,} ({df.loc[df['salary'].idxmin(), 'name']})")

# GroupBy
print("\\nAverage salary by department:")
dept_avg = df.groupby("dept")["salary"].mean().sort_values(ascending=False)
for dept, avg in dept_avg.items():
    print(f"  {dept}: £{avg:,.0f}")

# Filter
senior = df[df["yoe"] >= 5].sort_values("salary", ascending=False)
print("\\nSenior staff (5+ years):")
print(senior[["name","yoe","salary"]].to_string(index=False))
`,
    createdAt: Date.now(),
    updatedAt: Date.now(),
  },
  {
    id: 'file-fibonacci',
    name: 'fibonacci.py',
    type: 'file',
    parentId: 'folder-examples',
    content: `# Fibonacci sequence — multiple approaches

def fib_recursive(n):
    """Recursive (slow for large n)."""
    if n <= 1: return n
    return fib_recursive(n-1) + fib_recursive(n-2)

def fib_iterative(n):
    """Iterative (fast, O(n))."""
    a, b = 0, 1
    for _ in range(n):
        a, b = b, a + b
    return a

def fib_generator(limit):
    """Generator — yields Fibonacci numbers up to limit."""
    a, b = 0, 1
    while a <= limit:
        yield a
        a, b = b, a + b

# Compare
print("Fibonacci sequence (first 15):")
print([fib_iterative(i) for i in range(15)])

print("\\nFibonacci up to 1000 (generator):")
print(list(fib_generator(1000)))

print(f"\\nfib(10) = {fib_iterative(10)}")
print(f"fib(20) = {fib_iterative(20)}")
print(f"fib(30) = {fib_iterative(30)}")

# Golden ratio approximation
fib_30 = fib_iterative(30)
fib_29 = fib_iterative(29)
print(f"\\nGolden ratio ≈ {fib_30/fib_29:.10f}")
print(f"φ (actual)  = 1.6180339887...")
`,
    createdAt: Date.now(),
    updatedAt: Date.now(),
  },
  {
    id: 'file-statistics',
    name: 'statistics_demo.py',
    type: 'file',
    parentId: 'folder-examples',
    content: `import statistics as st
import random

random.seed(42)

# Generate sample data
data = [random.gauss(50, 15) for _ in range(50)]
data = [round(x) for x in data]

print("=== Statistics Demo ===")
print(f"Data ({len(data)} values): {sorted(data)[:10]}... (first 10 shown)")
print()
print(f"Mean:    {st.mean(data):.2f}")
print(f"Median:  {st.median(data):.2f}")
print(f"Mode:    {st.mode(data)}")
print(f"Std dev: {st.stdev(data):.2f}")
print(f"Variance:{st.variance(data):.2f}")
print(f"Min:     {min(data)}")
print(f"Max:     {max(data)}")

# Histogram (ASCII)
from collections import Counter
buckets = Counter(x // 10 * 10 for x in data)
print("\\nDistribution:")
for bucket in sorted(buckets):
    bar = "█" * buckets[bucket]
    print(f"  {bucket:3d}-{bucket+9}: {bar} ({buckets[bucket]})")
`,
    createdAt: Date.now(),
    updatedAt: Date.now(),
  },
]

// ── Reducer ────────────────────────────────────────────────────────────────

function reducer(state: VFSState, action: VFSAction): VFSState {
  switch (action.type) {
    case 'LOAD':
      return { ...state, nodes: action.nodes, loaded: true }

    case 'CREATE':
      return {
        ...state,
        nodes: { ...state.nodes, [action.node.id]: action.node },
      }

    case 'UPDATE_CONTENT': {
      const existing = state.nodes[action.id]
      if (!existing) return state
      const updated = { ...existing, content: action.content, updatedAt: Date.now() }
      return { ...state, nodes: { ...state.nodes, [action.id]: updated } }
    }

    case 'RENAME': {
      const existing = state.nodes[action.id]
      if (!existing) return state
      const updated = { ...existing, name: action.name, updatedAt: Date.now() }
      return { ...state, nodes: { ...state.nodes, [action.id]: updated } }
    }

    case 'DELETE': {
      const { [action.id]: _deleted, ...rest } = state.nodes
      return { ...state, nodes: rest }
    }

    default:
      return state
  }
}

// ── Context ────────────────────────────────────────────────────────────────

export interface VFSContextValue {
  nodes: Record<string, VFSNode>
  loaded: boolean
  getRootNodes: () => VFSNode[]
  getChildren: (parentId: string) => VFSNode[]
  createFile: (name: string, parentId?: string | null, content?: string) => Promise<VFSNode>
  createFolder: (name: string, parentId?: string | null) => Promise<VFSNode>
  updateContent: (id: string, content: string) => Promise<void>
  renameNode: (id: string, name: string) => Promise<void>
  deleteNode: (id: string) => Promise<void>
  getNode: (id: string) => VFSNode | undefined
}

import React from 'react'

export const VFSContext = createContext<VFSContextValue | null>(null)

export function VFSProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, { nodes: {}, loaded: false })

  // Load from IndexedDB on mount
  useEffect(() => {
    loadAll().then((nodes) => {
      if (Object.keys(nodes).length === 0) {
        // First run — seed with default files
        const defaultNodes: Record<string, VFSNode> = {}
        DEFAULT_FILES.forEach((f) => { defaultNodes[f.id] = f })
        Promise.all(DEFAULT_FILES.map(persist)).then(() => {
          dispatch({ type: 'LOAD', nodes: defaultNodes })
        })
      } else {
        dispatch({ type: 'LOAD', nodes })
      }
    })
  }, [])

  const getRootNodes = useCallback(() =>
    Object.values(state.nodes).filter((n) => n.parentId === null),
    [state.nodes]
  )

  const getChildren = useCallback((parentId: string) =>
    Object.values(state.nodes).filter((n) => n.parentId === parentId),
    [state.nodes]
  )

  const createFile = useCallback(async (
    name: string,
    parentId: string | null = null,
    content = ''
  ): Promise<VFSNode> => {
    const node: VFSNode = {
      id: `file-${Date.now()}-${Math.random().toString(36).slice(2)}`,
      name,
      type: 'file',
      parentId,
      content,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    }
    await persist(node)
    dispatch({ type: 'CREATE', node })
    return node
  }, [])

  const createFolder = useCallback(async (
    name: string,
    parentId: string | null = null
  ): Promise<VFSNode> => {
    const node: VFSNode = {
      id: `folder-${Date.now()}-${Math.random().toString(36).slice(2)}`,
      name,
      type: 'folder',
      parentId,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    }
    await persist(node)
    dispatch({ type: 'CREATE', node })
    return node
  }, [])

  const updateContent = useCallback(async (id: string, content: string) => {
    dispatch({ type: 'UPDATE_CONTENT', id, content })
    const node = state.nodes[id]
    if (node) await persist({ ...node, content, updatedAt: Date.now() })
  }, [state.nodes])

  const renameNode = useCallback(async (id: string, name: string) => {
    dispatch({ type: 'RENAME', id, name })
    const node = state.nodes[id]
    if (node) await persist({ ...node, name, updatedAt: Date.now() })
  }, [state.nodes])

  const deleteNode = useCallback(async (id: string) => {
    // Also delete all children recursively
    const toDelete = [id]
    const findChildren = (pid: string) => {
      Object.values(state.nodes).forEach((n) => {
        if (n.parentId === pid) {
          toDelete.push(n.id)
          if (n.type === 'folder') findChildren(n.id)
        }
      })
    }
    findChildren(id)
    await Promise.all(toDelete.map(remove))
    toDelete.forEach((d) => dispatch({ type: 'DELETE', id: d }))
  }, [state.nodes])

  const getNode = useCallback((id: string) => state.nodes[id], [state.nodes])

  const value: VFSContextValue = {
    nodes: state.nodes,
    loaded: state.loaded,
    getRootNodes,
    getChildren,
    createFile,
    createFolder,
    updateContent,
    renameNode,
    deleteNode,
    getNode,
  }

  return React.createElement(VFSContext.Provider, { value }, children)
}

export function useVFS(): VFSContextValue {
  const ctx = useContext(VFSContext)
  if (!ctx) throw new Error('useVFS must be used inside VFSProvider')
  return ctx
}
