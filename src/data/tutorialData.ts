export interface TutorialStep {
  title: string
  explanation: string
  code: string
  expectedOutput?: string
  hint?: string
}

export interface Tutorial {
  id: string
  title: string
  emoji: string
  description: string
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  estimatedMinutes: number
  tags: string[]
  steps: TutorialStep[]
}

export const TUTORIALS: Tutorial[] = [
  {
    id: 'python-basics',
    title: 'Python Basics',
    emoji: '🐍',
    description: 'Variables, data types, and your first Python programs. Start here if you\'re brand new to Python.',
    difficulty: 'beginner',
    estimatedMinutes: 10,
    tags: ['variables', 'strings', 'numbers', 'types'],
    steps: [
      {
        title: 'Hello, World!',
        explanation: `**print()** is your window to the world. It outputs text and values to the console.

You can print:
- Strings (text in quotes)
- Numbers (no quotes needed)
- Expressions (Python computes the value first)
- Multiple values separated by commas

Run the code to see the output!`,
        code: `# Your first Python program!
print("Hello, World!")
print("Python is awesome 🐍")
print(2 + 2)
print("The answer is", 6 * 7)`,
        expectedOutput: `Hello, World!\nPython is awesome 🐍\n4\nThe answer is 42`,
        hint: 'The # symbol starts a comment — Python ignores everything after it on that line.',
      },
      {
        title: 'Variables & Data Types',
        explanation: `**Variables** store values. In Python, you don't need to declare the type — Python infers it.

**Core types:**
| Type | Example | Description |
|------|---------|-------------|
| \`int\` | \`42\` | Whole numbers |
| \`float\` | \`3.14\` | Decimal numbers |
| \`str\` | \`"hello"\` | Text (in quotes) |
| \`bool\` | \`True\` | True or False |

Use **type()** to check what type a variable is.`,
        code: `name = "Alice"
age = 25
height = 1.75
is_student = True

print(f"Name: {name}")
print(f"Age: {age}")
print(f"Height: {height}m")
print(f"Student: {is_student}")

# Check types
print(type(name))   # <class 'str'>
print(type(age))    # <class 'int'>
print(type(height)) # <class 'float'>`,
        expectedOutput: `Name: Alice\nAge: 25\nHeight: 1.75m\nStudent: True`,
        hint: 'The f before the string (f-string) lets you embed variables directly with {}.',
      },
      {
        title: 'String Operations',
        explanation: `Strings are sequences of characters. Python provides many built-in methods to manipulate them.

**Key string operations:**
- **Concatenation**: \`"Hello" + " " + "World"\`
- **Repetition**: \`"ha" * 3\` → \`"hahaha"\`
- **Slicing**: \`s[0:5]\` gets characters 0 through 4
- **Methods**: \`.upper()\`, \`.lower()\`, \`.replace()\`, \`.split()\``,
        code: `sentence = "The quick brown fox"

# Basic operations
print(len(sentence))           # Length
print(sentence.upper())        # UPPERCASE
print(sentence.replace("fox", "🦊"))

# Slicing
print(sentence[4:9])           # "quick"
print(sentence[-3:])           # "fox"

# Split & join
words = sentence.split()
print(words)
print(" | ".join(words))

# f-string formatting
pi = 3.14159
print(f"π ≈ {pi:.2f}")        # 2 decimal places`,
        hint: 'Negative indices count from the end: s[-1] is the last character.',
      },
      {
        title: 'Basic Arithmetic',
        explanation: `Python handles math beautifully. Here are all the arithmetic operators:

| Operator | Meaning | Example |
|----------|---------|---------|
| \`+\` | Addition | \`3 + 4\` → \`7\` |
| \`-\` | Subtraction | \`10 - 3\` → \`7\` |
| \`*\` | Multiplication | \`3 * 4\` → \`12\` |
| \`/\` | Division (float) | \`7 / 2\` → \`3.5\` |
| \`//\` | Floor division | \`7 // 2\` → \`3\` |
| \`%\` | Modulo (remainder) | \`7 % 2\` → \`1\` |
| \`**\` | Exponentiation | \`2 ** 8\` → \`256\` |`,
        code: `# Arithmetic operators
a, b = 17, 5

print(f"{a} + {b} = {a + b}")
print(f"{a} - {b} = {a - b}")
print(f"{a} * {b} = {a * b}")
print(f"{a} / {b} = {a / b}")
print(f"{a} // {b} = {a // b}  (floor)")
print(f"{a} % {b} = {a % b}   (remainder)")
print(f"{a} ** {b} = {a ** b}")

# Practical: compound interest
principal = 1000
rate = 0.07
years = 10
amount = principal * (1 + rate) ** years
print(f"\\n£1000 at 7% for 10 years = £{amount:.2f}")`,
        hint: 'Use ** for powers: 2**10 is 1024. The modulo % operator is great for checking if a number is odd/even!',
      },
    ],
  },
  {
    id: 'lists-and-loops',
    title: 'Lists & Loops',
    emoji: '🔁',
    description: 'Master Python lists, for loops, while loops, and list comprehensions — the backbone of data processing.',
    difficulty: 'beginner',
    estimatedMinutes: 12,
    tags: ['lists', 'loops', 'comprehension', 'range'],
    steps: [
      {
        title: 'Creating & Accessing Lists',
        explanation: `A **list** is an ordered, mutable collection of items. It can hold any mix of types.

**Key operations:**
- Access by index: \`fruits[0]\` (first item)
- Negative index: \`fruits[-1]\` (last item)
- Slice: \`fruits[1:3]\` (items at index 1 and 2)
- Length: \`len(fruits)\``,
        code: `# Creating lists
fruits = ["apple", "banana", "cherry", "date", "elderberry"]
numbers = [10, 20, 30, 40, 50]
mixed  = [1, "hello", 3.14, True, [1, 2, 3]]

print("Fruits:", fruits)
print("First:", fruits[0])
print("Last:", fruits[-1])
print("Slice [1:3]:", fruits[1:3])
print("Length:", len(fruits))

# Modifying lists
fruits.append("fig")
fruits.insert(1, "avocado")
fruits.remove("date")
print("\\nModified:", fruits)`,
        hint: 'Lists are 0-indexed: the first item is fruits[0], the second is fruits[1], and so on.',
      },
      {
        title: 'For Loops',
        explanation: `The **for** loop iterates over any sequence: lists, strings, ranges.

**Patterns:**
- Loop over items: \`for item in list:\`
- Loop with index: \`for i, item in enumerate(list):\`
- Loop over numbers: \`for i in range(10):\`

**range()** is very useful:
- \`range(n)\` → 0 to n-1
- \`range(start, stop)\` → start to stop-1
- \`range(start, stop, step)\` → step by step`,
        code: `# Basic for loop
scores = [85, 92, 78, 95, 88, 71, 99]

total = 0
for score in scores:
    total += score
print(f"Average: {total / len(scores):.1f}")

# enumerate — get index and value
print("\\nGradebook:")
for i, score in enumerate(scores, 1):
    grade = "A" if score >= 90 else "B" if score >= 80 else "C"
    print(f"  Student {i}: {score} ({grade})")

# range
print("\\nCountdown:")
for i in range(5, 0, -1):
    print(i, end=" ")
print("🚀")`,
        hint: 'enumerate(list, start=1) is great when you need both the index and value at the same time.',
      },
      {
        title: 'List Comprehensions',
        explanation: `**List comprehensions** let you create lists in a single, readable line. They're one of Python's most loved features!

**Syntax:**
\`\`\`python
result = [expression for item in iterable if condition]
\`\`\`

The \`if condition\` part is optional — it filters items.`,
        code: `# Without comprehension (verbose)
squares_old = []
for n in range(1, 11):
    squares_old.append(n ** 2)

# With comprehension (Pythonic!)
squares = [n ** 2 for n in range(1, 11)]
print("Squares:", squares)

# With filtering
evens = [n for n in range(1, 21) if n % 2 == 0]
print("Even numbers:", evens)

# String processing
words = ["hello", "WORLD", "Python", "DATA"]
normalized = [w.lower().capitalize() for w in words]
print("Normalized:", normalized)

# Nested: multiplication table
table = [[i * j for j in range(1, 6)] for i in range(1, 6)]
for row in table:
    print(row)`,
        hint: 'Think of it as reading English backwards: "squares of n for each n in range(1,11)".',
      },
      {
        title: 'While Loops',
        explanation: `A **while** loop runs as long as a condition is True.

Use it when you don't know how many iterations you need. Always ensure the condition eventually becomes False — otherwise you get an infinite loop!

**Key keywords:**
- \`break\` — exit the loop immediately
- \`continue\` — skip to the next iteration`,
        code: `# Basic while loop
n = 1
while n <= 10:
    print(n, end=" ")
    n += 1
print()

# Finding first prime > 100
def is_prime(n):
    if n < 2: return False
    for i in range(2, int(n**0.5) + 1):
        if n % i == 0: return False
    return True

candidate = 101
while not is_prime(candidate):
    candidate += 1
print(f"First prime > 100: {candidate}")

# break & continue
print("\\nNumbers except multiples of 3:")
i = 0
while i < 15:
    i += 1
    if i % 3 == 0:
        continue   # Skip multiples of 3
    print(i, end=" ")`,
        hint: 'Always double-check while loops — make sure the variable being tested changes inside the loop!',
      },
    ],
  },
  {
    id: 'functions',
    title: 'Functions & Scope',
    emoji: '🔧',
    description: 'Write reusable, clean functions with parameters, return values, default arguments, and lambda expressions.',
    difficulty: 'beginner',
    estimatedMinutes: 15,
    tags: ['functions', 'parameters', 'lambda', 'scope', 'decorators'],
    steps: [
      {
        title: 'Defining Functions',
        explanation: `Functions group code into reusable blocks. Use **def** to define one.

**Anatomy of a function:**
\`\`\`python
def function_name(parameter1, parameter2):
    """Docstring: describes what it does."""
    # body
    return result
\`\`\`

- **Parameters** are variables the function expects as input
- **Return value** is what the function sends back (optional)
- **Docstring** (triple-quoted string) documents the function`,
        code: `def greet(name, greeting="Hello"):
    """Return a personalized greeting."""
    return f"{greeting}, {name}! 👋"

def calculate_bmi(weight_kg, height_m):
    """Calculate Body Mass Index."""
    bmi = weight_kg / height_m ** 2
    if bmi < 18.5: category = "Underweight"
    elif bmi < 25: category = "Normal"
    elif bmi < 30: category = "Overweight"
    else:          category = "Obese"
    return bmi, category

# Call functions
print(greet("Alice"))
print(greet("Bob", "Hi"))

bmi, cat = calculate_bmi(70, 1.75)
print(f"BMI: {bmi:.1f} ({cat})")`,
        hint: 'Functions can return multiple values as a tuple: return a, b. Unpack with a, b = func().',
      },
      {
        title: 'Lambda & Built-in Functions',
        explanation: `**Lambda** creates short anonymous functions for one-off use. They're great with **map()**, **filter()**, **sorted()**.

**Lambda syntax:**
\`\`\`python
lambda args: expression
\`\`\`

**Key built-ins for sequences:**
- \`map(func, iterable)\` — apply func to every item
- \`filter(func, iterable)\` — keep items where func is True
- \`sorted(iterable, key=func)\` — sort by key`,
        code: `# Lambda examples
double  = lambda x: x * 2
add     = lambda x, y: x + y
is_even = lambda x: x % 2 == 0

print(double(7))       # 14
print(add(3, 4))       # 7
print(is_even(10))     # True

# map, filter, sorted
nums = [3, 1, 4, 1, 5, 9, 2, 6, 5]

doubled  = list(map(lambda x: x * 2, nums))
evens    = list(filter(lambda x: x % 2 == 0, nums))
sorted_d = sorted(nums, reverse=True)

print("Doubled:", doubled)
print("Evens:  ", evens)
print("Sorted: ", sorted_d)

# Sort a list of tuples by second element
students = [("Alice", 92), ("Bob", 87), ("Carol", 95)]
ranked = sorted(students, key=lambda s: s[1], reverse=True)
for rank, (name, score) in enumerate(ranked, 1):
    print(f"  #{rank} {name}: {score}")`,
        hint: 'lambda is best for simple one-liners. For complex logic, always use a named def function.',
      },
      {
        title: '*args and **kwargs',
        explanation: `Sometimes you don't know how many arguments a function will receive. Python handles this with:

- **\*args** — accepts any number of positional arguments (as a tuple)
- **\*\*kwargs** — accepts any number of keyword arguments (as a dict)

You can use them together!`,
        code: `# *args — variable positional arguments
def sum_all(*numbers):
    """Sum any number of arguments."""
    return sum(numbers)

print(sum_all(1, 2, 3))          # 6
print(sum_all(10, 20, 30, 40))   # 100

# **kwargs — variable keyword arguments
def describe(**attributes):
    """Describe something using keyword arguments."""
    for key, value in attributes.items():
        print(f"  {key}: {value}")

describe(name="Python", version=3.11, type="language")

# Combined
def flexible(required, *extras, **options):
    print(f"Required: {required}")
    print(f"Extras:   {extras}")
    print(f"Options:  {options}")

flexible("main", 1, 2, 3, debug=True, verbose=False)`,
        hint: 'The names args and kwargs are conventional but not mandatory — you could write *stuff, **more.',
      },
    ],
  },
  {
    id: 'dictionaries',
    title: 'Dictionaries & Sets',
    emoji: '📚',
    description: 'Key-value pairs, fast lookups, and unique collections. Master Python\'s most versatile data structures.',
    difficulty: 'beginner',
    estimatedMinutes: 12,
    tags: ['dict', 'set', 'lookup', 'hashmap'],
    steps: [
      {
        title: 'Dictionaries',
        explanation: `A **dictionary** maps keys to values. It's like a real dictionary: look up a word (key) to get its definition (value).

**Key features:**
- Extremely fast lookup (O(1) average)
- Keys must be unique and immutable (strings, numbers, tuples)
- Values can be anything, including other dicts

\`\`\`python
d = {key1: value1, key2: value2}
\`\`\``,
        code: `# Creating dictionaries
person = {
    "name": "Alice",
    "age": 30,
    "skills": ["Python", "SQL", "ML"],
    "active": True
}

# Access
print(person["name"])                   # Alice
print(person.get("salary", "N/A"))      # Safe access with default

# Add / update
person["city"] = "London"
person["age"] = 31

# Iterate
print("\\nAll attributes:")
for key, value in person.items():
    print(f"  {key}: {value}")

# Dict comprehension
squares = {n: n**2 for n in range(1, 6)}
print("\\nSquares:", squares)

# Nested dict
inventory = {
    "apple":  {"price": 0.99, "qty": 150},
    "banana": {"price": 0.49, "qty": 80},
}
for item, info in inventory.items():
    print(f"{item}: £{info['price']} × {info['qty']} = £{info['price']*info['qty']:.2f}")`,
        hint: 'Use .get(key, default) instead of d[key] when the key might not exist — it won\'t raise a KeyError.',
      },
      {
        title: 'Sets',
        explanation: `A **set** is an unordered collection of **unique** elements. Duplicates are automatically removed.

**Use sets when you need:**
- Deduplication
- Fast membership testing (\`in\` is O(1))
- Set math: union, intersection, difference

\`\`\`python
s = {1, 2, 3}     # Set literal
s = set([1,2,2])  # From list — duplicates removed
\`\`\``,
        code: `# Sets — unique elements only
a = {1, 2, 3, 4, 5}
b = {4, 5, 6, 7, 8}

print("A:", a)
print("B:", b)
print("Union (A | B):",        a | b)
print("Intersection (A & B):", a & b)
print("Difference (A - B):",   a - b)
print("Symmetric diff (A ^ B):", a ^ b)

# Deduplication
words = ["the", "quick", "the", "brown", "fox", "the", "fox"]
unique_words = set(words)
print("\\nUnique words:", unique_words)
print(f"Total: {len(words)}, Unique: {len(unique_words)}")

# Membership test — very fast
valid_tags = {"python", "data", "ml", "web", "api"}
user_tags  = ["python", "gaming", "ml", "sports"]
approved = [t for t in user_tags if t in valid_tags]
print("\\nApproved tags:", approved)`,
        hint: 'Set operations use symbols: | for union, & for intersection, - for difference, ^ for symmetric difference.',
      },
    ],
  },
  {
    id: 'numpy-intro',
    title: 'NumPy Arrays',
    emoji: '🔢',
    description: 'Learn NumPy — the foundation of scientific Python. Fast arrays, broadcasting, and linear algebra.',
    difficulty: 'intermediate',
    estimatedMinutes: 15,
    tags: ['numpy', 'arrays', 'broadcasting', 'linear-algebra'],
    steps: [
      {
        title: 'Creating Arrays',
        explanation: `**NumPy arrays** (ndarray) are the backbone of scientific Python. They're:
- **Faster** than Python lists (operations run in C)
- **Memory-efficient** (homogeneous typed elements)
- **Vectorized** (no need for explicit loops)

**Ways to create arrays:**
- From list: \`np.array([1, 2, 3])\`
- Zeros/ones: \`np.zeros(5)\`, \`np.ones((3,4))\`
- Range: \`np.arange(0, 10, 0.5)\`
- Evenly spaced: \`np.linspace(0, 1, 50)\``,
        code: `import numpy as np

# Create arrays
a = np.array([1, 2, 3, 4, 5])
b = np.zeros(5)
c = np.ones((2, 3))
d = np.arange(0, 10, 2)
e = np.linspace(0, 1, 6)

print("a:", a)
print("zeros:", b)
print("ones 2×3:\\n", c)
print("arange:", d)
print("linspace:", e)

# Array properties
matrix = np.array([[1,2,3],[4,5,6],[7,8,9]])
print("\\nShape:", matrix.shape)    # (3, 3)
print("Dtype:", matrix.dtype)    # int64
print("Size:", matrix.size)      # 9
print("Ndim:", matrix.ndim)      # 2`,
        hint: 'NumPy arrays must contain elements of the same type (dtype). Mixed types get upcasted.',
      },
      {
        title: 'Array Operations & Broadcasting',
        explanation: `NumPy applies operations **element-wise** — no loops needed!

**Broadcasting** lets NumPy work with arrays of different shapes, following rules:
1. Arrays are compared dimension by dimension (from right)
2. Dimensions of size 1 are "stretched" to match

This is what makes code like \`array + 5\` or \`matrix * row_vector\` work.`,
        code: `import numpy as np

a = np.array([1, 2, 3, 4, 5])
b = np.array([10, 20, 30, 40, 50])

# Element-wise operations — no loop needed!
print("a + b:", a + b)
print("a * b:", a * b)
print("a ** 2:", a ** 2)

# Broadcasting: scalar applies to whole array
print("a * 3:", a * 3)
print("a + 100:", a + 100)

# Math functions
print("sqrt(a):", np.sqrt(a))
print("log(b):", np.round(np.log(b), 2))

# Statistics
data = np.random.randint(0, 100, size=20)
print("\\nData:", data)
print(f"Min: {data.min()}, Max: {data.max()}")
print(f"Mean: {data.mean():.2f}, Std: {data.std():.2f}")
print(f"Median: {np.median(data):.1f}")`,
        hint: 'NumPy functions like np.sqrt(), np.sin(), np.log() all work on entire arrays at once.',
      },
      {
        title: 'Slicing & Indexing',
        explanation: `NumPy array slicing is similar to Python lists, but extended to multiple dimensions.

**2D indexing:**
- \`m[row, col]\` — single element
- \`m[0:2, :]\` — first 2 rows, all columns
- \`m[:, 1]\` — all rows, column 1
- Boolean indexing: \`a[a > 3]\` — filter by condition`,
        code: `import numpy as np

# 2D array indexing
m = np.array([[1, 2, 3],
              [4, 5, 6],
              [7, 8, 9]])

print("Full matrix:\\n", m)
print("Element [1,2]:", m[1, 2])      # 6
print("Row 0:", m[0, :])              # [1 2 3]
print("Col 1:", m[:, 1])              # [2 5 8]
print("Top-left 2×2:\\n", m[:2, :2])

# Boolean indexing (very powerful!)
data = np.random.randn(10)  # 10 random normal values
print("\\nData:", np.round(data, 2))
print("Positive:", np.round(data[data > 0], 2))
print("Count positive:", np.sum(data > 0))

# where — conditional selection
clamped = np.where(data > 0, data, 0)  # Keep positive, set negative to 0
print("Clamped:", np.round(clamped, 2))`,
        hint: 'np.where(condition, x, y) is like a vectorized if-else: returns x where True, y where False.',
      },
    ],
  },
  {
    id: 'pandas-intro',
    title: 'Pandas DataFrames',
    emoji: '🐼',
    description: 'Explore, clean, and analyze tabular data with Pandas — the data analyst\'s superpower.',
    difficulty: 'intermediate',
    estimatedMinutes: 18,
    tags: ['pandas', 'dataframe', 'groupby', 'merge', 'cleaning'],
    steps: [
      {
        title: 'Creating DataFrames',
        explanation: `A **DataFrame** is a 2D labeled data structure — like a spreadsheet in Python.

It has:
- **Rows** (indexed, default 0, 1, 2, ...)
- **Columns** (named, typed)
- **Series** — one column is a Series

**Create from:**
- Dict of lists (most common)
- List of dicts (each dict = one row)
- CSV: \`pd.read_csv("file.csv")\``,
        code: `import pandas as pd

# Create from dict
df = pd.DataFrame({
    "product": ["Laptop", "Phone", "Tablet", "Watch", "Headphones"],
    "price":   [999,      699,     399,      249,     199],
    "category":["Electronics"] * 5,
    "rating":  [4.5, 4.7, 4.2, 4.0, 4.8],
    "in_stock":[True, True, False, True, False]
})

print(df)
print("\\nShape:", df.shape)     # (rows, cols)
print("\\nInfo:")
print(df.dtypes)
print("\\nDescribe:")
print(df.describe())`,
        hint: 'df.describe() gives count, mean, std, min, quartiles, and max for all numeric columns.',
      },
      {
        title: 'Selecting & Filtering',
        explanation: `**Selecting data from DataFrames:**

| Operation | Syntax |
|-----------|--------|
| Single column | \`df["col"]\` |
| Multiple columns | \`df[["col1", "col2"]]\` |
| Filter rows | \`df[df["col"] > value]\` |
| Multiple conditions | \`df[(cond1) & (cond2)]\` |
| loc — label-based | \`df.loc[rows, cols]\` |
| iloc — position-based | \`df.iloc[0:3, 1:3]\` |`,
        code: `import pandas as pd

df = pd.DataFrame({
    "name":  ["Alice","Bob","Carol","Dave","Eve"],
    "dept":  ["Eng","Mkt","Eng","HR","Eng"],
    "salary":[85000, 72000, 91000, 68000, 95000],
    "yoe":   [5, 3, 8, 2, 10],
})

# Select columns
print("Salaries:\\n", df["salary"])
print("\\nName & Dept:\\n", df[["name","dept"]])

# Filter rows
eng = df[df["dept"] == "Eng"]
print("\\nEngineering team:\\n", eng)

senior = df[(df["yoe"] >= 5) & (df["salary"] >= 85000)]
print("\\nSenior high-earners:\\n", senior[["name","yoe","salary"]])

# Sorting
top3 = df.nlargest(3, "salary")[["name","salary"]]
print("\\nTop 3 salaries:\\n", top3)`,
        hint: 'Always wrap multiple filter conditions in parentheses: df[(cond1) & (cond2)]. Use & for AND, | for OR.',
      },
      {
        title: 'GroupBy & Aggregation',
        explanation: `**GroupBy** is Pandas' most powerful feature — it lets you split data into groups and apply aggregations.

**Pattern:** \`df.groupby("column").agg(function)\`

**Common aggregation functions:**
- \`mean()\`, \`sum()\`, \`count()\`
- \`min()\`, \`max()\`, \`median()\`
- \`std()\`, \`var()\`
- \`agg({"col1": "mean", "col2": "sum"})\` — different funcs per col`,
        code: `import pandas as pd

sales = pd.DataFrame({
    "month":   ["Jan","Jan","Feb","Feb","Mar","Mar"],
    "product": ["A","B","A","B","A","B"],
    "revenue": [1200, 800, 1500, 950, 1100, 1200],
    "units":   [120, 80, 150, 95, 110, 120]
})

# Group by month
by_month = sales.groupby("month").agg({
    "revenue": "sum",
    "units":   "sum"
}).reset_index()
print("Monthly totals:\\n", by_month)

# Group by product
by_product = sales.groupby("product").agg(
    avg_revenue=("revenue","mean"),
    total_units=("units","sum"),
    months=("month","count")
)
print("\\nBy product:\\n", by_product)

# Pivot table
pivot = sales.pivot_table(
    values="revenue",
    index="month",
    columns="product",
    aggfunc="sum"
)
print("\\nRevenue pivot:\\n", pivot)`,
        hint: 'After groupby, use .reset_index() to turn the group keys back into regular columns.',
      },
    ],
  },
]
