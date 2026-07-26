export interface LibFunction {
  name: string
  signature: string
  description: string
  example: string
}

export interface LibEntry {
  id: string
  name: string
  tagline: string
  description: string
  icon: string
  category: 'core' | 'data' | 'viz' | 'ml' | 'web' | 'utils'
  installCommand: string
  pyodideAvailable: boolean
  docsUrl: string
  color: string
  functions: LibFunction[]
  quickSnippet: string
}

export const LIBRARY_DATA: LibEntry[] = [
  {
    id: 'numpy',
    name: 'NumPy',
    tagline: 'N-dimensional arrays & math',
    description: 'The fundamental package for numerical computing in Python. Fast, memory-efficient arrays, broadcasting, linear algebra, and Fourier transforms.',
    icon: '🔢',
    category: 'data',
    installCommand: 'pip install numpy',
    pyodideAvailable: true,
    docsUrl: 'https://numpy.org/doc/',
    color: '#4dabf7',
    functions: [
      { name: 'np.array', signature: 'np.array(object, dtype=None)', description: 'Create an ndarray from a list or nested list', example: 'np.array([1, 2, 3])' },
      { name: 'np.zeros', signature: 'np.zeros(shape)', description: 'Create an array filled with zeros', example: 'np.zeros((3, 4))' },
      { name: 'np.arange', signature: 'np.arange(start, stop, step)', description: 'Evenly spaced values in an interval', example: 'np.arange(0, 10, 0.5)' },
      { name: 'np.linspace', signature: 'np.linspace(start, stop, num)', description: 'Evenly spaced numbers over a range', example: 'np.linspace(0, 1, 50)' },
      { name: 'np.mean', signature: 'np.mean(a, axis=None)', description: 'Compute the arithmetic mean', example: 'np.mean([1, 2, 3, 4])' },
      { name: 'np.std', signature: 'np.std(a)', description: 'Compute standard deviation', example: 'np.std(data)' },
      { name: 'np.dot', signature: 'np.dot(a, b)', description: 'Dot product of two arrays', example: 'np.dot(a, b)' },
      { name: 'np.reshape', signature: 'a.reshape(shape)', description: 'Reshape array without changing data', example: 'a.reshape(3, 4)' },
    ],
    quickSnippet: `import numpy as np

# Create arrays
a = np.array([1, 2, 3, 4, 5])
b = np.linspace(0, 1, 5)

print("Array:", a)
print("Mean:", np.mean(a))
print("Std:", np.std(a))

# Matrix multiplication
m = np.array([[1, 2], [3, 4]])
print("\\nMatrix:\\n", m)
print("Squared:\\n", m @ m)`,
  },
  {
    id: 'pandas',
    name: 'Pandas',
    tagline: 'DataFrames for data analysis',
    description: 'Powerful data structures (DataFrame, Series) for data manipulation and analysis. Read CSV/Excel, group, filter, merge, and transform data.',
    icon: '🐼',
    category: 'data',
    installCommand: 'pip install pandas',
    pyodideAvailable: true,
    docsUrl: 'https://pandas.pydata.org/docs/',
    color: '#74c7ec',
    functions: [
      { name: 'pd.DataFrame', signature: 'pd.DataFrame(data, columns)', description: 'Create a 2D tabular data structure', example: 'pd.DataFrame({"a": [1,2], "b": [3,4]})' },
      { name: 'pd.read_csv', signature: 'pd.read_csv(filepath)', description: 'Read a CSV file into a DataFrame', example: 'pd.read_csv("data.csv")' },
      { name: 'df.head', signature: 'df.head(n=5)', description: 'Return first n rows', example: 'df.head(10)' },
      { name: 'df.describe', signature: 'df.describe()', description: 'Summary statistics', example: 'df.describe()' },
      { name: 'df.groupby', signature: 'df.groupby(by)', description: 'Group rows for aggregation', example: 'df.groupby("category").mean()' },
      { name: 'df.merge', signature: 'df.merge(right, on)', description: 'SQL-style join two DataFrames', example: 'df.merge(df2, on="id")' },
      { name: 'df.fillna', signature: 'df.fillna(value)', description: 'Fill missing values', example: 'df.fillna(0)' },
      { name: 'df.apply', signature: 'df.apply(func, axis)', description: 'Apply a function along an axis', example: 'df.apply(np.sum)' },
    ],
    quickSnippet: `import pandas as pd

# Create DataFrame
data = {
    'name': ['Alice', 'Bob', 'Charlie', 'Diana'],
    'age':  [25, 30, 35, 28],
    'score':[92.5, 88.0, 95.5, 91.0]
}
df = pd.DataFrame(data)

print(df)
print("\\nStats:")
print(df.describe())
print("\\nAvg score:", df['score'].mean())`,
  },
  {
    id: 'matplotlib',
    name: 'Matplotlib',
    tagline: 'Plotting & visualization',
    description: 'The most widely-used Python plotting library. Create line plots, bar charts, scatter plots, histograms, and much more.',
    icon: '📊',
    category: 'viz',
    installCommand: 'pip install matplotlib',
    pyodideAvailable: true,
    docsUrl: 'https://matplotlib.org/stable/api/',
    color: '#a6e3a1',
    functions: [
      { name: 'plt.plot', signature: 'plt.plot(x, y, **kwargs)', description: 'Line/scatter plot', example: 'plt.plot(x, y, "r--")' },
      { name: 'plt.bar', signature: 'plt.bar(x, height)', description: 'Bar chart', example: 'plt.bar(categories, values)' },
      { name: 'plt.hist', signature: 'plt.hist(x, bins)', description: 'Histogram', example: 'plt.hist(data, bins=20)' },
      { name: 'plt.scatter', signature: 'plt.scatter(x, y)', description: 'Scatter plot', example: 'plt.scatter(x, y, c="blue")' },
      { name: 'plt.title', signature: 'plt.title(label)', description: 'Set chart title', example: 'plt.title("Sales 2024")' },
      { name: 'plt.xlabel', signature: 'plt.xlabel(label)', description: 'Set x-axis label', example: 'plt.xlabel("Month")' },
      { name: 'plt.legend', signature: 'plt.legend()', description: 'Show legend', example: 'plt.legend(["Series 1"])' },
      { name: 'plt.savefig', signature: 'plt.savefig(fname)', description: 'Save figure to file', example: 'plt.savefig("plot.png")' },
    ],
    quickSnippet: `import matplotlib.pyplot as plt
import numpy as np

x = np.linspace(0, 2 * np.pi, 100)
fig, axes = plt.subplots(1, 2, figsize=(10, 4))

axes[0].plot(x, np.sin(x), label='sin(x)', color='#7c3aed')
axes[0].plot(x, np.cos(x), label='cos(x)', color='#06b6d4')
axes[0].set_title('Trig Functions')
axes[0].legend()

axes[1].hist(np.random.randn(500), bins=25, color='#22c55e', alpha=0.8)
axes[1].set_title('Normal Distribution')

plt.tight_layout()
plt.show()`,
  },
  {
    id: 'math',
    name: 'math',
    tagline: 'Built-in math functions',
    description: 'Python standard library math module. Trigonometry, logarithms, constants (pi, e, tau), and more. No installation needed.',
    icon: '➗',
    category: 'core',
    installCommand: '# Built-in, no install needed',
    pyodideAvailable: true,
    docsUrl: 'https://docs.python.org/3/library/math.html',
    color: '#f38ba8',
    functions: [
      { name: 'math.sqrt', signature: 'math.sqrt(x)', description: 'Square root', example: 'math.sqrt(144)  # 12.0' },
      { name: 'math.ceil', signature: 'math.ceil(x)', description: 'Round up to nearest integer', example: 'math.ceil(4.2)  # 5' },
      { name: 'math.floor', signature: 'math.floor(x)', description: 'Round down to nearest integer', example: 'math.floor(4.9)  # 4' },
      { name: 'math.log', signature: 'math.log(x, base)', description: 'Logarithm (natural if base omitted)', example: 'math.log(100, 10)  # 2.0' },
      { name: 'math.pi', signature: 'math.pi', description: 'The constant π ≈ 3.14159…', example: 'math.pi' },
      { name: 'math.factorial', signature: 'math.factorial(n)', description: 'n! (n factorial)', example: 'math.factorial(10)  # 3628800' },
      { name: 'math.gcd', signature: 'math.gcd(a, b)', description: 'Greatest common divisor', example: 'math.gcd(48, 18)  # 6' },
      { name: 'math.comb', signature: 'math.comb(n, k)', description: 'Binomial coefficient (n choose k)', example: 'math.comb(10, 3)  # 120' },
    ],
    quickSnippet: `import math

# Constants
print(f"π = {math.pi:.10f}")
print(f"e = {math.e:.10f}")

# Common functions
print(math.sqrt(2))
print(math.log(1000, 10))   # 3.0
print(math.factorial(10))   # 3628800

# Trig
angle = math.pi / 6  # 30 degrees
print(f"sin(30°) = {math.sin(angle):.4f}")  # 0.5`,
  },
  {
    id: 'statistics',
    name: 'statistics',
    tagline: 'Statistical functions (stdlib)',
    description: 'Python standard library module for basic statistics. Mean, median, mode, variance, stdev — no dependencies.',
    icon: '📈',
    category: 'core',
    installCommand: '# Built-in, no install needed',
    pyodideAvailable: true,
    docsUrl: 'https://docs.python.org/3/library/statistics.html',
    color: '#cba6f7',
    functions: [
      { name: 'statistics.mean', signature: 'statistics.mean(data)', description: 'Arithmetic mean', example: 'statistics.mean([2, 4, 6, 8])' },
      { name: 'statistics.median', signature: 'statistics.median(data)', description: 'Median value', example: 'statistics.median([1, 3, 5])' },
      { name: 'statistics.mode', signature: 'statistics.mode(data)', description: 'Most common value', example: 'statistics.mode([1,1,2,3])' },
      { name: 'statistics.stdev', signature: 'statistics.stdev(data)', description: 'Sample standard deviation', example: 'statistics.stdev(data)' },
      { name: 'statistics.variance', signature: 'statistics.variance(data)', description: 'Sample variance', example: 'statistics.variance(data)' },
      { name: 'statistics.correlation', signature: 'statistics.correlation(x, y)', description: 'Pearson correlation coefficient', example: 'statistics.correlation(x, y)' },
    ],
    quickSnippet: `import statistics as st

data = [2, 4, 4, 4, 5, 5, 7, 9]

print("Mean:    ", st.mean(data))
print("Median:  ", st.median(data))
print("Mode:    ", st.mode(data))
print("Std dev: ", round(st.stdev(data), 4))
print("Variance:", round(st.variance(data), 4))

# Python 3.10+
x = [1, 2, 3, 4, 5]
y = [2, 4, 5, 4, 5]
print("Correlation:", round(st.correlation(x, y), 4))`,
  },
  {
    id: 'collections',
    name: 'collections',
    tagline: 'Specialized container datatypes',
    description: 'Counter, defaultdict, OrderedDict, deque, namedtuple — powerful alternatives to built-in dict, list, set, and tuple.',
    icon: '📦',
    category: 'core',
    installCommand: '# Built-in, no install needed',
    pyodideAvailable: true,
    docsUrl: 'https://docs.python.org/3/library/collections.html',
    color: '#fab387',
    functions: [
      { name: 'Counter', signature: 'Counter(iterable)', description: 'Count occurrences of elements', example: 'Counter("hello world")' },
      { name: 'defaultdict', signature: 'defaultdict(default_factory)', description: 'Dict with default values', example: 'defaultdict(list)' },
      { name: 'deque', signature: 'deque(iterable, maxlen)', description: 'Double-ended queue (O(1) append/pop)', example: 'deque([1,2,3], maxlen=5)' },
      { name: 'namedtuple', signature: 'namedtuple(name, fields)', description: 'Tuple with named fields', example: 'Point = namedtuple("Point", ["x","y"])' },
      { name: 'OrderedDict', signature: 'OrderedDict()', description: 'Dict remembering insertion order', example: 'OrderedDict(a=1, b=2)' },
    ],
    quickSnippet: `from collections import Counter, defaultdict, deque

# Counter — frequency count
words = "the quick brown fox jumps over the lazy dog".split()
freq = Counter(words)
print("Top 3:", freq.most_common(3))

# defaultdict — no KeyError
graph = defaultdict(list)
graph['A'].append('B')
graph['A'].append('C')
print("Graph:", dict(graph))

# deque — sliding window
window = deque(maxlen=3)
for i in range(6):
    window.append(i)
    print(list(window))`,
  },
  {
    id: 'itertools',
    name: 'itertools',
    tagline: 'Efficient looping tools',
    description: 'Build fast, memory-efficient iterators. Combinations, permutations, chain, cycle, accumulate, groupby, and more.',
    icon: '🔄',
    category: 'core',
    installCommand: '# Built-in, no install needed',
    pyodideAvailable: true,
    docsUrl: 'https://docs.python.org/3/library/itertools.html',
    color: '#89dceb',
    functions: [
      { name: 'chain', signature: 'chain(*iterables)', description: 'Chain multiple iterables together', example: 'list(chain([1,2],[3,4]))' },
      { name: 'combinations', signature: 'combinations(iterable, r)', description: 'All r-length combinations', example: 'combinations("ABC", 2)' },
      { name: 'permutations', signature: 'permutations(iterable, r)', description: 'All r-length permutations', example: 'permutations([1,2,3])' },
      { name: 'product', signature: 'product(*iterables)', description: 'Cartesian product', example: 'product([0,1], repeat=3)' },
      { name: 'groupby', signature: 'groupby(iterable, key)', description: 'Group consecutive elements by key', example: 'groupby(data, key=lambda x: x[0])' },
      { name: 'accumulate', signature: 'accumulate(iterable)', description: 'Running total/accumulation', example: 'list(accumulate([1,2,3,4]))' },
    ],
    quickSnippet: `from itertools import combinations, permutations, accumulate

# Combinations
items = ['A', 'B', 'C', 'D']
print("Choose 2 from", items)
for combo in combinations(items, 2):
    print(combo, end=" ")
print()

# Running totals
sales = [100, 250, 180, 320, 90]
running = list(accumulate(sales))
print("\\nMonthly sales:", sales)
print("Cumulative:   ", running)`,
  },
  {
    id: 'json',
    name: 'json',
    tagline: 'JSON encode & decode',
    description: 'Parse JSON strings and serialize Python objects to JSON. Essential for API responses, config files, and data exchange.',
    icon: '📄',
    category: 'utils',
    installCommand: '# Built-in, no install needed',
    pyodideAvailable: true,
    docsUrl: 'https://docs.python.org/3/library/json.html',
    color: '#f9e2af',
    functions: [
      { name: 'json.loads', signature: 'json.loads(s)', description: 'Parse a JSON string to Python object', example: 'json.loads(\'{"key": 1}\')' },
      { name: 'json.dumps', signature: 'json.dumps(obj, indent)', description: 'Serialize object to JSON string', example: 'json.dumps(data, indent=2)' },
      { name: 'json.load', signature: 'json.load(fp)', description: 'Read JSON from file object', example: 'json.load(open("data.json"))' },
      { name: 'json.dump', signature: 'json.dump(obj, fp)', description: 'Write JSON to file object', example: 'json.dump(data, open("out.json","w"))' },
    ],
    quickSnippet: `import json

# Decode JSON
raw = '{"name": "Alice", "scores": [95, 88, 92], "active": true}'
data = json.loads(raw)
print(data['name'])
print(sum(data['scores']) / len(data['scores']))

# Encode JSON
output = json.dumps(data, indent=2)
print(output)`,
  },
  {
    id: 'datetime',
    name: 'datetime',
    tagline: 'Dates, times & timedeltas',
    description: 'Work with dates and times: parse strings, calculate differences, format output, handle timezones.',
    icon: '📅',
    category: 'utils',
    installCommand: '# Built-in, no install needed',
    pyodideAvailable: true,
    docsUrl: 'https://docs.python.org/3/library/datetime.html',
    color: '#b4befe',
    functions: [
      { name: 'datetime.now', signature: 'datetime.now()', description: 'Current local date and time', example: 'datetime.now()' },
      { name: 'datetime.strptime', signature: 'datetime.strptime(s, fmt)', description: 'Parse string to datetime', example: 'datetime.strptime("2024-01-15", "%Y-%m-%d")' },
      { name: 'dt.strftime', signature: 'dt.strftime(fmt)', description: 'Format datetime to string', example: 'dt.strftime("%B %d, %Y")' },
      { name: 'timedelta', signature: 'timedelta(days, hours, minutes)', description: 'Represent a duration', example: 'timedelta(days=30)' },
    ],
    quickSnippet: `from datetime import datetime, timedelta

now = datetime.now()
print("Now:", now.strftime("%Y-%m-%d %H:%M:%S"))

# Arithmetic
birthday = datetime(1990, 7, 15)
age_days = (now - birthday).days
print(f"Age in days: {age_days:,}")
print(f"Age in years: {age_days // 365}")

# Future date
deadline = now + timedelta(days=30)
print("Deadline:", deadline.strftime("%B %d, %Y"))`,
  },
  {
    id: 'random',
    name: 'random',
    tagline: 'Pseudo-random number generation',
    description: 'Generate random numbers, choose random items, shuffle lists, and sample without replacement.',
    icon: '🎲',
    category: 'core',
    installCommand: '# Built-in, no install needed',
    pyodideAvailable: true,
    docsUrl: 'https://docs.python.org/3/library/random.html',
    color: '#94e2d5',
    functions: [
      { name: 'random.random', signature: 'random.random()', description: 'Float in [0.0, 1.0)', example: 'random.random()' },
      { name: 'random.randint', signature: 'random.randint(a, b)', description: 'Integer in [a, b]', example: 'random.randint(1, 100)' },
      { name: 'random.choice', signature: 'random.choice(seq)', description: 'Random element from sequence', example: 'random.choice(["rock","paper","scissors"])' },
      { name: 'random.sample', signature: 'random.sample(population, k)', description: 'k unique random elements', example: 'random.sample(range(100), 6)' },
      { name: 'random.shuffle', signature: 'random.shuffle(x)', description: 'Shuffle list in place', example: 'random.shuffle(deck)' },
      { name: 'random.gauss', signature: 'random.gauss(mu, sigma)', description: 'Gaussian distribution sample', example: 'random.gauss(0, 1)' },
    ],
    quickSnippet: `import random

random.seed(42)  # Reproducible results

# Dice roll simulation
rolls = [random.randint(1, 6) for _ in range(1000)]
from collections import Counter
freq = Counter(rolls)
for face in sorted(freq):
    bar = "█" * (freq[face] // 10)
    print(f"{face}: {bar} ({freq[face]})")`,
  },
]

export const CATEGORIES = [
  { id: 'all',   label: 'All',          icon: '🌟' },
  { id: 'core',  label: 'Built-in',     icon: '🐍' },
  { id: 'data',  label: 'Data',         icon: '🔢' },
  { id: 'viz',   label: 'Visualize',    icon: '📊' },
  { id: 'utils', label: 'Utilities',    icon: '🔧' },
] as const
