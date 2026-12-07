import { useState } from 'react'
import './App.css'

/* ==========================================================================
   DevZone CodeLab — Challenges & Predefined Test Cases
   ========================================================================== */

const CODELAB_CHALLENGES = [
  {
    id: 'hello-world',
    title: 'Hello World',
    difficulty: 'Easy',
    topic: 'Basics',
    functionName: 'helloWorld',
    shortDesc: 'Return a friendly greeting string for any given name.',
    description:
      'Write a function named helloWorld that takes a name string (defaulting to "DevZone" if none is provided) and returns "Hello, <name>!".',
    examples: [
      { input: 'name = "DevZone"', output: '"Hello, DevZone!"' },
      { input: 'name = "Coder"', output: '"Hello, Coder!"' },
    ],
    constraints: ['Input is a non-empty string or undefined.', 'Return a single formatted greeting string.'],
    starterCode: {
      JavaScript: `function helloWorld(name = "DevZone") {
  // Return "Hello, <name>!"
  return \`Hello, \${name}!\`;
}`,
      Python: `def hello_world(name="DevZone"):
    # Starter template for practice
    return f"Hello, {name}!"`,
      Java: `public class Solution {
    // Starter template for practice
    public static String helloWorld(String name) {
        return "Hello, " + name + "!";
    }
}`,
    },
    testCases: [
      { label: 'Default greeting', args: ['DevZone'], expected: 'Hello, DevZone!' },
      { label: 'Custom name', args: ['Coder'], expected: 'Hello, Coder!' },
      { label: 'World greeting', args: ['World'], expected: 'Hello, World!' },
    ],
  },
  {
    id: 'two-sum',
    title: 'Two Sum',
    difficulty: 'Medium',
    topic: 'Arrays',
    functionName: 'twoSum',
    shortDesc: 'Find the indices of two numbers that add up to a target.',
    description:
      'Given an array of integers nums and an integer target, return an array [i, j] with the indices of the two distinct elements whose sum equals target.',
    examples: [
      { input: 'nums = [2, 7, 11, 15], target = 9', output: '[0, 1]' },
      { input: 'nums = [3, 2, 4], target = 6', output: '[1, 2]' },
    ],
    constraints: [
      'Each input has exactly one valid pair.',
      'You cannot use the same element index twice.',
    ],
    starterCode: {
      JavaScript: `function twoSum(nums, target) {
  // Return indices [i, j] where nums[i] + nums[j] === target
  return [];
}`,
      Python: `def two_sum(nums, target):
    # Starter template for practice
    seen = {}
    for i, num in enumerate(nums):
        needed = target - num
        if needed in seen:
            return [seen[needed], i]
        seen[num] = i
    return []`,
      Java: `import java.util.HashMap;

public class Solution {
    // Starter template for practice
    public static int[] twoSum(int[] nums, int target) {
        HashMap<Integer, Integer> seen = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            int needed = target - nums[i];
            if (seen.containsKey(needed)) {
                return new int[] { seen.get(needed), i };
            }
            seen.put(nums[i], i);
        }
        return new int[] {};
    }
}`,
    },
    testCases: [
      { label: 'Classic pair', args: [[2, 7, 11, 15], 9], expected: [0, 1] },
      { label: 'Middle pair', args: [[3, 2, 4], 6], expected: [1, 2] },
      { label: 'Duplicate values', args: [[3, 3], 6], expected: [0, 1] },
    ],
  },
  {
    id: 'reverse-string',
    title: 'Reverse String',
    difficulty: 'Easy',
    topic: 'Strings',
    functionName: 'reverseString',
    shortDesc: 'Return a new string with all characters in reverse order.',
    description:
      'Write a function named reverseString that accepts a string str and returns a new string with its characters reversed.',
    examples: [
      { input: 'str = "devzone"', output: '"enozved"' },
      { input: 'str = "react"', output: '"tcaer"' },
    ],
    constraints: ['Input is a valid string.', 'Preserve character casing.'],
    starterCode: {
      JavaScript: `function reverseString(str) {
  // Reverse the characters in str and return the result
  return "";
}`,
      Python: `def reverse_string(text):
    # Starter template for practice
    return text[::-1]`,
      Java: `public class Solution {
    // Starter template for practice
    public static String reverseString(String str) {
        return new StringBuilder(str).reverse().toString();
    }
}`,
    },
    testCases: [
      { label: 'Lowercase word', args: ['devzone'], expected: 'enozved' },
      { label: 'Framework name', args: ['react'], expected: 'tcaer' },
      { label: 'Single character', args: ['A'], expected: 'A' },
    ],
  },
  {
    id: 'palindrome-number',
    title: 'Palindrome Number',
    difficulty: 'Easy',
    topic: 'Math',
    functionName: 'isPalindrome',
    shortDesc: 'Check whether an integer reads the same forward and backward.',
    description:
      'Write a function named isPalindrome that takes an integer num and returns true if it reads the same forward and backward, and false otherwise.',
    examples: [
      { input: 'num = 121', output: 'true' },
      { input: 'num = -121', output: 'false' },
    ],
    constraints: ['Negative numbers are not palindromes.', 'Return a boolean value.'],
    starterCode: {
      JavaScript: `function isPalindrome(num) {
  // Return true if num is a palindrome, false otherwise
  if (num < 0) return false;
  return false;
}`,
      Python: `def is_palindrome(num):
    # Starter template for practice
    if num < 0:
        return False
    text = str(num)
    return text == text[::-1]`,
      Java: `public class Solution {
    // Starter template for practice
    public static boolean isPalindrome(int num) {
        if (num < 0) return false;
        String text = String.valueOf(num);
        String reversed = new StringBuilder(text).reverse().toString();
        return text.equals(reversed);
    }
}`,
    },
    testCases: [
      { label: 'Positive palindrome', args: [121], expected: true },
      { label: 'Negative number', args: [-121], expected: false },
      { label: 'Non-palindrome', args: [10], expected: false },
      { label: 'Single digit', args: [7], expected: true },
    ],
  },
  {
    id: 'fibonacci-number',
    title: 'Fibonacci Number',
    difficulty: 'Medium',
    topic: 'Sequences',
    functionName: 'fibonacci',
    shortDesc: 'Compute the nth number in the Fibonacci sequence.',
    description:
      'Write a function named fibonacci that accepts a non-negative integer n and returns the nth Fibonacci number, where F(0) = 0, F(1) = 1, and F(n) = F(n - 1) + F(n - 2).',
    examples: [
      { input: 'n = 4', output: '3' },
      { input: 'n = 6', output: '8' },
    ],
    constraints: ['0 <= n <= 30', 'Use an iterative loop for fast execution.'],
    starterCode: {
      JavaScript: `function fibonacci(n) {
  // Return the nth Fibonacci number
  if (n <= 1) return n;
  return 0;
}`,
      Python: `def fibonacci(n):
    # Starter template for practice
    if n <= 1:
        return n
    a, b = 0, 1
    for _ in range(2, n + 1):
        a, b = b, a + b
    return b`,
      Java: `public class Solution {
    // Starter template for practice
    public static int fibonacci(int n) {
        if (n <= 1) return n;
        int a = 0, b = 1;
        for (int i = 2; i <= n; i++) {
            int next = a + b;
            a = b;
            b = next;
        }
        return b;
    }
}`,
    },
    testCases: [
      { label: 'Base case n = 0', args: [0], expected: 0 },
      { label: 'Small n = 4', args: [4], expected: 3 },
      { label: 'Medium n = 6', args: [6], expected: 8 },
      { label: 'Larger n = 10', args: [10], expected: 55 },
    ],
  },
  {
    id: 'find-largest-number',
    title: 'Find Largest Number',
    difficulty: 'Easy',
    topic: 'Arrays',
    functionName: 'findLargest',
    shortDesc: 'Return the largest numeric value from a non-empty array.',
    description:
      'Write a function named findLargest that accepts a non-empty array of numbers nums and returns the largest value in the array.',
    examples: [
      { input: 'nums = [4, 19, 7, 2]', output: '19' },
      { input: 'nums = [-12, -3, -25]', output: '-3' },
    ],
    constraints: ['nums contains at least one number.', 'Works with negative numbers too.'],
    starterCode: {
      JavaScript: `function findLargest(nums) {
  // Return the largest number inside nums
  return nums[0];
}`,
      Python: `def find_largest(nums):
    # Starter template for practice
    largest = nums[0]
    for value in nums:
        if value > largest:
            largest = value
    return largest`,
      Java: `public class Solution {
    // Starter template for practice
    public static int findLargest(int[] nums) {
        int largest = nums[0];
        for (int value : nums) {
            if (value > largest) {
                largest = value;
            }
        }
        return largest;
    }
}`,
    },
    testCases: [
      { label: 'Positive numbers', args: [[4, 19, 7, 2]], expected: 19 },
      { label: 'Negative numbers', args: [[-12, -3, -25]], expected: -3 },
      { label: 'Single element', args: [[42]], expected: 42 },
    ],
  },
]

const LANGUAGES = ['JavaScript', 'Python', 'Java']

function createInitialDrafts() {
  const drafts = {}
  for (const challenge of CODELAB_CHALLENGES) {
    drafts[challenge.id] = { ...challenge.starterCode }
  }
  return drafts
}

function areValuesEqual(a, b) {
  if (Object.is(a, b)) return true
  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) return false
    return a.every((item, index) => areValuesEqual(item, b[index]))
  }
  return false
}

function formatValue(value) {
  if (value === undefined) return 'undefined'
  try {
    return JSON.stringify(value)
  } catch {
    return String(value)
  }
}

function runJavaScriptTests(code, challenge) {
  let userFn = null
  try {
    const factory = new Function(
      `${code}\nreturn typeof ${challenge.functionName} === 'function' ? ${challenge.functionName} : null;`,
    )
    userFn = factory()
  } catch (error) {
    return {
      compileError: `SyntaxError: ${error.message}`,
      results: [],
    }
  }

  if (!userFn) {
    return {
      compileError: `Function "${challenge.functionName}" was not found. Keep the starter function name unchanged.`,
      results: [],
    }
  }

  const results = challenge.testCases.map((tc) => {
    const clonedArgs = JSON.parse(JSON.stringify(tc.args))
    const inputText = clonedArgs.map((arg) => formatValue(arg)).join(', ')
    const expectedText = formatValue(tc.expected)

    try {
      const actual = userFn(...clonedArgs)
      const passed = areValuesEqual(actual, tc.expected)
      return {
        label: tc.label,
        inputText,
        expectedText,
        actualText: formatValue(actual),
        passed,
        error: null,
      }
    } catch (error) {
      return {
        label: tc.label,
        inputText,
        expectedText,
        actualText: `Error: ${error.message}`,
        passed: false,
        error: error.message,
      }
    }
  })

  return {
    compileError: null,
    results,
  }
}

/* ==========================================================================
   Existing DevZone Hub Data (Preserved)
   ========================================================================== */

const LEARNING_TRACKS = [
  {
    id: 'react-fundamentals',
    title: 'React & Modern JavaScript',
    category: 'Frontend',
    level: 'Beginner',
    duration: '12 hrs',
    description:
      'Master components, props, hooks, and state management by building real interactive interfaces from scratch.',
    tags: ['React 19', 'JSX', 'Hooks', 'ES6+'],
    roadmap: [
      'Understand JSX syntax and component thinking',
      'Pass data cleanly with props and children',
      'Manage interactive UI with useState and useEffect',
      'Build reusable forms, filters, and modals',
    ],
  },
  {
    id: 'plain-css-mastery',
    title: 'Plain CSS Layout Systems',
    category: 'Frontend',
    level: 'Beginner',
    duration: '8 hrs',
    description:
      'Build responsive, accessible web layouts with Flexbox, CSS Grid, and custom properties without any external framework.',
    tags: ['CSS Grid', 'Flexbox', 'Variables', 'Responsive'],
    roadmap: [
      'Structure spacing and typography with CSS variables',
      'Create 1D toolbars and navbars using Flexbox',
      'Design responsive card grids with CSS Grid',
      'Add smooth transitions and dark-mode themes',
    ],
  },
  {
    id: 'rest-api-design',
    title: 'Node.js & REST API Essentials',
    category: 'Backend',
    level: 'Intermediate',
    duration: '14 hrs',
    description:
      'Design predictable HTTP endpoints, validate payloads, handle errors gracefully, and structure clean service layers.',
    tags: ['Node.js', 'HTTP', 'JSON', 'Auth'],
    roadmap: [
      'Understand HTTP methods, headers, and status codes',
      'Design clean resource-based routes',
      'Validate user input and return helpful errors',
      'Document endpoints and test edge cases',
    ],
  },
  {
    id: 'git-ci-workflow',
    title: 'Git, Vite & Deployment Workflows',
    category: 'DevOps',
    level: 'Beginner',
    duration: '6 hrs',
    description:
      'Ship confidently with clean branching workflows, fast Vite production builds, and automated quality checks.',
    tags: ['Git', 'Vite', 'Builds', 'CLI'],
    roadmap: [
      'Use branches, commits, and pull requests cleanly',
      'Configure Vite dev server and production bundling',
      'Run linters and automated checks before release',
      'Deploy static frontend apps to modern hosts',
    ],
  },
  {
    id: 'web-performance',
    title: 'Web Performance & Accessibility',
    category: 'Frontend',
    level: 'Advanced',
    duration: '10 hrs',
    description:
      'Optimize Core Web Vitals, reduce bundle weight, and ensure keyboard and screen-reader friendliness across devices.',
    tags: ['A11y', 'Lighthouse', 'Semantic HTML', 'Caching'],
    roadmap: [
      'Audit semantic landmarks, contrast, and focus states',
      'Minimize unnecessary re-renders in React trees',
      'Optimize images, fonts, and asset loading order',
      'Measure and improve page responsiveness',
    ],
  },
  {
    id: 'ai-dev-workflows',
    title: 'Applied AI & Prompt Engineering',
    category: 'AI & Data',
    level: 'Intermediate',
    duration: '9 hrs',
    description:
      'Integrate structured outputs, evaluation datasets, and practical developer assistants into everyday engineering work.',
    tags: ['Prompts', 'JSON Schema', 'Evals', 'Workflows'],
    roadmap: [
      'Write clear, testable system and task instructions',
      'Enforce predictable JSON output formats',
      'Evaluate model responses against concrete rubrics',
      'Design human-in-the-loop review interfaces',
    ],
  },
]

const PROJECT_IDEAS = [
  {
    title: 'Developer Snippet Vault',
    stack: 'React + Local State',
    difficulty: 'Beginner',
    summary:
      'A searchable personal library for saving reusable CSS utilities, Git commands, and JavaScript helper functions.',
    features: ['Tag filtering', 'One-click copy', 'Live code preview'],
  },
  {
    title: 'Pomodoro Focus Timer for Coders',
    stack: 'React + Plain CSS',
    difficulty: 'Beginner',
    summary:
      'A distraction-free coding timer with 25/5 focus intervals, task checklist, and session counter.',
    features: ['Start/pause/reset controls', 'Session log', 'Custom theme toggle'],
  },
  {
    title: 'API Response Explorer',
    stack: 'React + JSON Tools',
    difficulty: 'Intermediate',
    summary:
      'An interactive viewer that parses raw JSON responses, highlights nested keys, and formats clean previews.',
    features: ['Tree/pretty view', 'Syntax validation', 'Sample payload presets'],
  },
  {
    title: 'CSS Grid Playground',
    stack: 'React + CSS Variables',
    difficulty: 'Intermediate',
    summary:
      'A visual layout builder where developers tweak columns, gaps, and alignment and export plain CSS.',
    features: ['Live column sliders', 'Responsive preview', 'CSS export button'],
  },
]

const INITIAL_POSTS = [
  {
    id: 1,
    author: 'Aarav Mehta',
    role: 'Frontend Engineer',
    category: 'Showcase',
    title: 'Built a zero-dependency CSS grid dashboard in under 200 lines',
    description:
      'Switched from a heavy UI kit to CSS custom properties and Grid auto-fit. Page load felt instant and styling became much easier to debug.',
    votes: 34,
    timeAgo: '2h ago',
  },
  {
    id: 2,
    author: 'Maya Lin',
    role: 'Full-Stack Learner',
    category: 'Tip',
    title: 'Quick rule for clean React state: derive values instead of duplicating them',
    description:
      'Instead of storing filteredTracks in a separate state variable, compute it right from tracks, searchQuery, and activeCategory during render.',
    votes: 28,
    timeAgo: '5h ago',
  },
  {
    id: 3,
    author: 'Samir Patel',
    role: 'UI Developer',
    category: 'Question',
    title: 'What are your favorite starter projects for practicing React hooks?',
    description:
      'Looking for small, weekend-sized apps that teach useState, controlled forms, and conditional rendering without needing a backend.',
    votes: 19,
    timeAgo: '1d ago',
  },
]

const CODE_SNIPPETS = {
  React: `function DevZoneCard({ title, level }) {
  return (
    <article className="track-card">
      <span className="badge">{level}</span>
      <h3>{title}</h3>
    </article>
  )
}`,
  CSS: `.track-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.25rem;
}`,
  Vite: `// Run your local DevZone app
npm create vite@latest frontend -- --template react
cd frontend
npm install
npm run dev`,
}

const SAMPLE_JSON = `{
  "platform": "DevZone",
  "studio": "DevZone CodeLab",
  "stack": ["React", "Vite", "Plain CSS"],
  "features": {
    "challenges": 6,
    "tracks": 6,
    "backendRequired": false
  }
}`

function App() {
  const [theme, setTheme] = useState('dark')
  const [activeNav, setActiveNav] = useState('home')

  // DevZone CodeLab state
  const [activeChallengeId, setActiveChallengeId] = useState('hello-world')
  const [selectedLanguage, setSelectedLanguage] = useState('JavaScript')
  const [challengeFilter, setChallengeFilter] = useState('All')
  const [codeDrafts, setCodeDrafts] = useState(createInitialDrafts)
  const [solvedChallengeIds, setSolvedChallengeIds] = useState([])
  const [runReport, setRunReport] = useState(null)

  // Hero snippet state
  const [snippetTab, setSnippetTab] = useState('React')
  const [copiedSnippet, setCopiedSnippet] = useState(false)

  // Learning tracks filter & bookmark state
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [bookmarkedIds, setBookmarkedIds] = useState(['react-fundamentals'])
  const [showBookmarksOnly, setShowBookmarksOnly] = useState(false)
  const [selectedTrack, setSelectedTrack] = useState(null)

  // Interactive developer tools state
  const [activeTool, setActiveTool] = useState('json')
  const [jsonInput, setJsonInput] = useState(SAMPLE_JSON)
  const [jsonOutput, setJsonOutput] = useState('')
  const [jsonError, setJsonError] = useState('')

  const [shadowX, setShadowX] = useState(0)
  const [shadowY, setShadowY] = useState(14)
  const [shadowBlur, setShadowBlur] = useState(32)
  const [shadowColor, setShadowColor] = useState('#8b5cf6')
  const [copiedCss, setCopiedCss] = useState(false)

  const [ideaIndex, setIdeaIndex] = useState(0)

  // Community posts state (in-memory, no backend)
  const [posts, setPosts] = useState(INITIAL_POSTS)
  const [votedPostIds, setVotedPostIds] = useState([])
  const [newPostTitle, setNewPostTitle] = useState('')
  const [newPostCategory, setNewPostCategory] = useState('Showcase')
  const [newPostDescription, setNewPostDescription] = useState('')
  const [formNotice, setFormNotice] = useState('')

  // Join modal state
  const [isJoinOpen, setIsJoinOpen] = useState(false)
  const [memberEmail, setMemberEmail] = useState('')
  const [memberRole, setMemberRole] = useState('Frontend Developer')
  const [joinedSuccess, setJoinedSuccess] = useState(false)

  // Derived DevZone CodeLab metrics
  const activeChallenge =
    CODELAB_CHALLENGES.find((item) => item.id === activeChallengeId) ||
    CODELAB_CHALLENGES[0]

  const currentCode = codeDrafts[activeChallenge.id][selectedLanguage]

  const easyChallenges = CODELAB_CHALLENGES.filter((c) => c.difficulty === 'Easy')
  const mediumChallenges = CODELAB_CHALLENGES.filter((c) => c.difficulty === 'Medium')

  const easySolvedCount = easyChallenges.filter((c) =>
    solvedChallengeIds.includes(c.id),
  ).length
  const mediumSolvedCount = mediumChallenges.filter((c) =>
    solvedChallengeIds.includes(c.id),
  ).length

  const totalSolvedCount = solvedChallengeIds.length
  const totalChallengesCount = CODELAB_CHALLENGES.length
  const overallPercent = Math.round((totalSolvedCount / totalChallengesCount) * 100)
  const easyPercent = Math.round((easySolvedCount / easyChallenges.length) * 100)
  const mediumPercent = Math.round((mediumSolvedCount / mediumChallenges.length) * 100)
  const learningStreak = 3 + (totalSolvedCount > 0 ? 1 : 0)

  const visibleChallenges = CODELAB_CHALLENGES.filter((challenge) => {
    if (challengeFilter === 'Solved') {
      return solvedChallengeIds.includes(challenge.id)
    }
    if (challengeFilter === 'Easy' || challengeFilter === 'Medium') {
      return challenge.difficulty === challengeFilter
    }
    return true
  })

  function handleSelectChallenge(challengeId, shouldScroll = false) {
    setActiveChallengeId(challengeId)
    setRunReport(null)
    if (shouldScroll) {
      const el = document.getElementById('codelab-workspace')
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }
  }

  function handleLanguageChange(language) {
    setSelectedLanguage(language)
    setRunReport(null)
  }

  function handleEditorChange(nextValue) {
    setCodeDrafts((prev) => ({
      ...prev,
      [activeChallenge.id]: {
        ...prev[activeChallenge.id],
        [selectedLanguage]: nextValue,
      },
    }))
  }

  function handleEditorKeyDown(event) {
    if (event.key === 'Tab') {
      event.preventDefault()
      const { selectionStart, selectionEnd } = event.target
      const updated =
        currentCode.slice(0, selectionStart) + '  ' + currentCode.slice(selectionEnd)
      handleEditorChange(updated)
      requestAnimationFrame(() => {
        event.target.selectionStart = selectionStart + 2
        event.target.selectionEnd = selectionStart + 2
      })
    }
  }

  function handleResetEditor() {
    const starter = activeChallenge.starterCode[selectedLanguage]
    setCodeDrafts((prev) => ({
      ...prev,
      [activeChallenge.id]: {
        ...prev[activeChallenge.id],
        [selectedLanguage]: starter,
      },
    }))
    setRunReport(null)
  }

  function handleRunOrSubmit(isSubmit) {
    if (selectedLanguage !== 'JavaScript') {
      setRunReport({
        mode: 'preview-only',
        language: selectedLanguage,
        isSubmit,
        message: `${selectedLanguage} runs in starter-template preview mode only (this app is frontend-only with no backend compiler). Switch the language selector to JavaScript to execute live test cases.`,
        results: [],
      })
      return
    }

    const execution = runJavaScriptTests(currentCode, activeChallenge)
    if (execution.compileError) {
      setRunReport({
        mode: 'error',
        language: 'JavaScript',
        isSubmit,
        message: execution.compileError,
        results: [],
      })
      return
    }

    const passedCount = execution.results.filter((r) => r.passed).length
    const allPassed = passedCount === execution.results.length

    if (isSubmit && allPassed && !solvedChallengeIds.includes(activeChallenge.id)) {
      setSolvedChallengeIds((prev) => [...prev, activeChallenge.id])
    }

    setRunReport({
      mode: allPassed ? 'pass' : 'fail',
      language: 'JavaScript',
      isSubmit,
      passedCount,
      totalCount: execution.results.length,
      message: isSubmit
        ? allPassed
          ? `Accepted! "${activeChallenge.title}" passed all ${execution.results.length} test cases and is marked Solved.`
          : `Submission incomplete: ${passedCount} of ${execution.results.length} test cases passed.`
        : allPassed
          ? `All ${execution.results.length} test cases passed! Click Submit to record your progress.`
          : `${passedCount} of ${execution.results.length} test cases passed. Review the details below.`,
      results: execution.results,
    })
  }

  const editorLineCount = currentCode.split('\n').length

  // Existing DevZone Tracks & Tools helpers
  const categories = ['All', 'Frontend', 'Backend', 'DevOps', 'AI & Data']

  const filteredTracks = LEARNING_TRACKS.filter((track) => {
    const matchesCategory =
      selectedCategory === 'All' || track.category === selectedCategory
    const matchesBookmark =
      !showBookmarksOnly || bookmarkedIds.includes(track.id)
    const query = searchQuery.trim().toLowerCase()
    const matchesQuery =
      !query ||
      track.title.toLowerCase().includes(query) ||
      track.description.toLowerCase().includes(query) ||
      track.tags.some((tag) => tag.toLowerCase().includes(query))

    return matchesCategory && matchesBookmark && matchesQuery
  })

  function handleCopySnippet() {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(CODE_SNIPPETS[snippetTab]).catch(() => {})
    }
    setCopiedSnippet(true)
    setTimeout(() => setCopiedSnippet(false), 1800)
  }

  function toggleBookmark(id) {
    setBookmarkedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    )
  }

  function handleFormatJson(pretty) {
    try {
      const parsed = JSON.parse(jsonInput)
      setJsonOutput(pretty ? JSON.stringify(parsed, null, 2) : JSON.stringify(parsed))
      setJsonError('')
    } catch (error) {
      setJsonOutput('')
      setJsonError(error.message)
    }
  }

  const generatedShadowCss = `box-shadow: ${shadowX}px ${shadowY}px ${shadowBlur}px -6px ${shadowColor}66;`

  function handleCopyShadowCss() {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(generatedShadowCss).catch(() => {})
    }
    setCopiedCss(true)
    setTimeout(() => setCopiedCss(false), 1800)
  }

  function handleNextIdea() {
    setIdeaIndex((prev) => (prev + 1) % PROJECT_IDEAS.length)
  }

  function handleVotePost(postId) {
    const alreadyVoted = votedPostIds.includes(postId)
    setVotedPostIds((prev) =>
      alreadyVoted ? prev.filter((id) => id !== postId) : [...prev, postId],
    )
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId
          ? { ...post, votes: post.votes + (alreadyVoted ? -1 : 1) }
          : post,
      ),
    )
  }

  function handleAddPost(event) {
    event.preventDefault()
    if (!newPostTitle.trim() || !newPostDescription.trim()) {
      setFormNotice('Please enter both a title and a short description.')
      return
    }

    const newPost = {
      id: Date.now(),
      author: 'You (Local Session)',
      role: 'DevZone Member',
      category: newPostCategory,
      title: newPostTitle.trim(),
      description: newPostDescription.trim(),
      votes: 1,
      timeAgo: 'Just now',
    }

    setPosts((prev) => [newPost, ...prev])
    setVotedPostIds((prev) => [...prev, newPost.id])
    setNewPostTitle('')
    setNewPostDescription('')
    setFormNotice('Post added to the community feed!')
    setTimeout(() => setFormNotice(''), 2500)
  }

  function handleJoinSubmit(event) {
    event.preventDefault()
    if (!memberEmail.trim()) return
    setJoinedSuccess(true)
  }

  const currentIdea = PROJECT_IDEAS[ideaIndex]

  return (
    <div className={`app-shell theme-${theme}`}>
      <header className="navbar">
        <div className="container navbar-inner">
          <a
            href="#home"
            className="brand"
            onClick={() => setActiveNav('home')}
          >
            <span className="brand-mark">&lt;/&gt;</span>
            <span className="brand-name">DevZone</span>
          </a>

          <nav className="nav-links" aria-label="Main navigation">
            {[
              { id: 'home', label: 'Home' },
              { id: 'codelab', label: 'CodeLab' },
              { id: 'tracks', label: 'Tracks' },
              { id: 'tools', label: 'Tools' },
              { id: 'community', label: 'Community' },
            ].map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`nav-link ${activeNav === item.id ? 'is-active' : ''}`}
                onClick={() => setActiveNav(item.id)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              aria-label="Toggle color theme"
            >
              {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
            </button>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                setJoinedSuccess(false)
                setIsJoinOpen(true)
              }}
            >
              Join DevZone
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section id="home" className="hero-section">
          <div className="container hero-grid">
            <div className="hero-content">
              <span className="pill-badge">
                Frontend-Only React + Vite + Plain CSS
              </span>
              <h1>Build, Learn &amp; Ship Faster in DevZone</h1>
              <p className="hero-subtitle">
                Your clean workspace for structured coding tracks, interactive
                practice inside <strong>DevZone CodeLab</strong>, browser-based
                utilities, and community project ideas — crafted purely with
                React, JavaScript, and plain CSS.
              </p>

              <div className="hero-cta-row">
                <a href="#codelab" className="btn btn-primary">
                  Open DevZone CodeLab
                </a>
                <a href="#tracks" className="btn btn-secondary">
                  Explore Tracks
                </a>
              </div>

              <div className="hero-stats">
                <div className="stat-item">
                  <strong>{CODELAB_CHALLENGES.length}</strong>
                  <span>CodeLab Challenges</span>
                </div>
                <div className="stat-item">
                  <strong>{LEARNING_TRACKS.length}</strong>
                  <span>Curated Tracks</span>
                </div>
                <div className="stat-item">
                  <strong>{totalSolvedCount}</strong>
                  <span>Solved Today</span>
                </div>
              </div>
            </div>

            <div className="code-showcase" aria-label="Interactive code preview">
              <div className="code-showcase-header">
                <div className="window-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                <div className="snippet-tabs">
                  {Object.keys(CODE_SNIPPETS).map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      className={`snippet-tab ${snippetTab === tab ? 'is-active' : ''}`}
                      onClick={() => setSnippetTab(tab)}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  className="copy-btn"
                  onClick={handleCopySnippet}
                >
                  {copiedSnippet ? 'Copied!' : 'Copy'}
                </button>
              </div>
              <pre className="code-block">
                <code>{CODE_SNIPPETS[snippetTab]}</code>
              </pre>
            </div>
          </div>
        </section>

        {/* ================================================================
            DevZone CodeLab — Redesigned Coding Practice Platform
           ================================================================ */}
        <section id="codelab" className="codelab-section">
          <div className="container">
            {/* CodeLab Dashboard */}
            <div className="codelab-dashboard">
              <div className="codelab-banner">
                <div>
                  <span className="codelab-pill">DEVZONE CODELAB STUDIO</span>
                  <h2>Welcome to DevZone CodeLab</h2>
                  <p className="codelab-subtitle">
                    Practice fundamental algorithms in a calm, distraction-free
                    developer workspace with live JavaScript test execution and
                    multi-language starter templates.
                  </p>
                </div>

                <div className="codelab-visual-progress">
                  <div className="visual-progress-top">
                    <span>Learning Progress</span>
                    <strong>{overallPercent}% Complete</strong>
                  </div>
                  <div
                    className="progress-track"
                    role="progressbar"
                    aria-valuenow={overallPercent}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label="Overall CodeLab completion"
                  >
                    <div
                      className="progress-fill"
                      style={{ width: `${overallPercent}%` }}
                    />
                  </div>
                  <span className="progress-caption">
                    {totalSolvedCount} of {totalChallengesCount} challenges completed in this session
                  </span>
                </div>
              </div>

              <div className="dashboard-metrics">
                <div className="metric-card">
                  <span className="metric-label">Total Problems Solved</span>
                  <strong className="metric-value">
                    {totalSolvedCount} <span>/ {totalChallengesCount}</span>
                  </strong>
                  <span className="metric-hint">Live JS submissions</span>
                </div>

                <div className="metric-card">
                  <span className="metric-label">Easy Problems</span>
                  <strong className="metric-value metric-easy">
                    {easySolvedCount} <span>/ {easyChallenges.length}</span>
                  </strong>
                  <span className="metric-hint">Core syntax &amp; logic</span>
                </div>

                <div className="metric-card">
                  <span className="metric-label">Medium Problems</span>
                  <strong className="metric-value metric-medium">
                    {mediumSolvedCount} <span>/ {mediumChallenges.length}</span>
                  </strong>
                  <span className="metric-hint">Patterns &amp; optimization</span>
                </div>

                <div className="metric-card">
                  <span className="metric-label">Current Learning Streak</span>
                  <strong className="metric-value metric-streak">
                    {learningStreak} Days
                  </strong>
                  <span className="metric-hint">
                    {totalSolvedCount > 0 ? '+1 streak boost active!' : 'Solve 1 problem to boost'}
                  </span>
                </div>
              </div>
            </div>

            {/* Challenge Explorer */}
            <div className="codelab-block">
              <div className="codelab-block-header">
                <div>
                  <p className="codelab-kicker">Challenge Explorer</p>
                  <h3>Pick a Coding Challenge</h3>
                </div>

                <div className="filter-pills" role="group" aria-label="Filter challenges">
                  {['All', 'Easy', 'Medium', 'Solved'].map((filterName) => (
                    <button
                      key={filterName}
                      type="button"
                      className={`codelab-filter-pill ${challengeFilter === filterName ? 'is-active' : ''}`}
                      onClick={() => setChallengeFilter(filterName)}
                    >
                      {filterName}
                    </button>
                  ))}
                </div>
              </div>

              {visibleChallenges.length === 0 ? (
                <div className="codelab-empty">
                  <p>No solved challenges yet. Run and submit a JavaScript solution below to earn your first badge!</p>
                  <button
                    type="button"
                    className="btn codelab-btn-secondary"
                    onClick={() => setChallengeFilter('All')}
                  >
                    Show All Challenges
                  </button>
                </div>
              ) : (
                <div className="challenge-grid">
                  {visibleChallenges.map((challenge) => {
                    const isActive = challenge.id === activeChallenge.id
                    const isSolved = solvedChallengeIds.includes(challenge.id)

                    return (
                      <article
                        key={challenge.id}
                        className={`challenge-card ${isActive ? 'is-selected' : ''} ${isSolved ? 'is-solved' : ''}`}
                      >
                        <div className="challenge-card-top">
                          <span
                            className={`diff-badge diff-${challenge.difficulty.toLowerCase()}`}
                          >
                            {challenge.difficulty}
                          </span>
                          <span className="topic-chip">{challenge.topic}</span>
                          {isSolved && (
                            <span className="solved-chip">✓ Solved</span>
                          )}
                        </div>

                        <h4>{challenge.title}</h4>
                        <p className="challenge-desc">{challenge.shortDesc}</p>

                        <div className="challenge-card-footer">
                          <span className="test-count">
                            {challenge.testCases.length} test cases
                          </span>
                          <button
                            type="button"
                            className={`btn ${isActive ? 'codelab-btn-primary' : 'codelab-btn-secondary'}`}
                            onClick={() => handleSelectChallenge(challenge.id, true)}
                          >
                            {isActive ? 'Active in Editor' : 'Start Challenge'}
                          </button>
                        </div>
                      </article>
                    )
                  })}
                </div>
              )}
            </div>

            {/* Coding Workspace — Split Screen + Bottom Test Panel */}
            <div id="codelab-workspace" className="codelab-block">
              <div className="workspace-shell">
                <div className="workspace-topbar">
                  <div className="workspace-title-group">
                    <span className="workspace-dot" aria-hidden="true" />
                    <span className="workspace-label">CodeLab Studio</span>
                    <div className="workspace-switcher">
                      {CODELAB_CHALLENGES.map((item) => {
                        const solved = solvedChallengeIds.includes(item.id)
                        return (
                          <button
                            key={item.id}
                            type="button"
                            className={`switcher-pill ${item.id === activeChallenge.id ? 'is-active' : ''}`}
                            onClick={() => handleSelectChallenge(item.id, false)}
                          >
                            {solved ? '✓ ' : ''}
                            {item.title}
                          </button>
                        )
                      })}
                    </div>
                  </div>
                </div>

                {/* Split Screen */}
                <div className="workspace-split">
                  {/* Left Panel: Problem Description & Examples */}
                  <div className="workspace-left">
                    <div className="problem-header">
                      <div>
                        <div className="problem-badges">
                          <span
                            className={`diff-badge diff-${activeChallenge.difficulty.toLowerCase()}`}
                          >
                            {activeChallenge.difficulty}
                          </span>
                          <span className="topic-chip">{activeChallenge.topic}</span>
                          {solvedChallengeIds.includes(activeChallenge.id) && (
                            <span className="solved-chip">✓ Completed</span>
                          )}
                        </div>
                        <h3>{activeChallenge.title}</h3>
                      </div>
                    </div>

                    <p className="problem-description">
                      {activeChallenge.description}
                    </p>

                    <div className="problem-section">
                      <h4>Examples</h4>
                      <div className="examples-stack">
                        {activeChallenge.examples.map((ex, idx) => (
                          <div key={ex.input} className="example-box">
                            <span className="example-title">Example {idx + 1}</span>
                            <div className="example-line">
                              <strong>Input:</strong> <code>{ex.input}</code>
                            </div>
                            <div className="example-line">
                              <strong>Output:</strong> <code>{ex.output}</code>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="problem-section">
                      <h4>Notes &amp; Constraints</h4>
                      <ul className="constraints-list">
                        {activeChallenge.constraints.map((rule) => (
                          <li key={rule}>{rule}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Right Panel: Code Editor */}
                  <div className="workspace-right">
                    <div className="editor-toolbar">
                      <div className="editor-lang-group">
                        <label htmlFor="codelab-language" className="sr-only">
                          Select programming language
                        </label>
                        <select
                          id="codelab-language"
                          className="lang-select"
                          value={selectedLanguage}
                          onChange={(e) => handleLanguageChange(e.target.value)}
                        >
                          {LANGUAGES.map((lang) => (
                            <option key={lang} value={lang}>
                              {lang}
                            </option>
                          ))}
                        </select>

                        <span
                          className={`runner-badge ${selectedLanguage === 'JavaScript' ? 'is-live' : 'is-preview'}`}
                        >
                          {selectedLanguage === 'JavaScript'
                            ? 'Live JS Runner'
                            : 'Starter Template'}
                        </span>
                      </div>

                      <div className="editor-actions">
                        <button
                          type="button"
                          className="btn codelab-btn-ghost"
                          onClick={handleResetEditor}
                        >
                          Reset
                        </button>
                        <button
                          type="button"
                          className="btn codelab-btn-secondary"
                          onClick={() => handleRunOrSubmit(false)}
                        >
                          Run Code
                        </button>
                        <button
                          type="button"
                          className="btn codelab-btn-primary"
                          onClick={() => handleRunOrSubmit(true)}
                        >
                          Submit
                        </button>
                      </div>
                    </div>

                    <div className="editor-surface">
                      <div className="editor-gutter" aria-hidden="true">
                        {Array.from({ length: editorLineCount }, (_, idx) => (
                          <span key={idx + 1}>{idx + 1}</span>
                        ))}
                      </div>
                      <textarea
                        aria-label={`${activeChallenge.title} ${selectedLanguage} code editor`}
                        className="editor-textarea"
                        value={currentCode}
                        onChange={(e) => handleEditorChange(e.target.value)}
                        onKeyDown={handleEditorKeyDown}
                        spellCheck={false}
                      />
                    </div>
                  </div>
                </div>

                {/* Bottom Panel: Test Cases & Results */}
                <div className="workspace-bottom">
                  <div className="results-header">
                    <div className="results-title-wrap">
                      <h4>Test Cases &amp; Results</h4>
                      <span className="results-meta">
                        {selectedLanguage === 'JavaScript'
                          ? `${activeChallenge.testCases.length} predefined JavaScript cases`
                          : `${selectedLanguage} starter code preview (switch to JavaScript to run tests)`}
                      </span>
                    </div>

                    {runReport && (
                      <span className={`run-status-pill status-${runReport.mode}`}>
                        {runReport.mode === 'pass' &&
                          `${runReport.passedCount}/${runReport.totalCount} Passed`}
                        {runReport.mode === 'fail' &&
                          `${runReport.passedCount}/${runReport.totalCount} Passed`}
                        {runReport.mode === 'error' && 'Execution Error'}
                        {runReport.mode === 'preview-only' && 'Template Preview'}
                      </span>
                    )}
                  </div>

                  {runReport && (
                    <div
                      className={`run-feedback-banner banner-${runReport.mode}`}
                      role="status"
                    >
                      {runReport.message}
                    </div>
                  )}

                  <div className="testcase-grid">
                    {activeChallenge.testCases.map((tc, index) => {
                      const result = runReport?.results?.[index]
                      const inputStr = tc.args.map((a) => formatValue(a)).join(', ')
                      const expectedStr = formatValue(tc.expected)
                      const statusClass = result
                        ? result.passed
                          ? 'case-pass'
                          : 'case-fail'
                        : 'case-idle'

                      return (
                        <div key={tc.label} className={`testcase-card ${statusClass}`}>
                          <div className="testcase-card-head">
                            <span className="testcase-name">
                              Case {index + 1}: {tc.label}
                            </span>
                            <span className="testcase-badge">
                              {result
                                ? result.passed
                                  ? 'PASS'
                                  : 'FAIL'
                                : 'READY'}
                            </span>
                          </div>
                          <div className="testcase-row">
                            <span>Input:</span>
                            <code>{inputStr}</code>
                          </div>
                          <div className="testcase-row">
                            <span>Expected:</span>
                            <code>{expectedStr}</code>
                          </div>
                          {result && (
                            <div className="testcase-row">
                              <span>Output:</span>
                              <code>{result.actualText}</code>
                            </div>
                          )}
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Progress Section */}
            <div className="codelab-block">
              <div className="progress-panel">
                <div className="progress-bars-column">
                  <p className="codelab-kicker">Progress Tracker</p>
                  <h3>Difficulty-Wise Mastery</h3>

                  <div className="progress-bar-group">
                    <div className="progress-label-row">
                      <span>Overall Completion</span>
                      <strong>
                        {totalSolvedCount} / {totalChallengesCount} ({overallPercent}%)
                      </strong>
                    </div>
                    <div className="progress-track">
                      <div
                        className="progress-fill"
                        style={{ width: `${overallPercent}%` }}
                      />
                    </div>
                  </div>

                  <div className="progress-bar-group">
                    <div className="progress-label-row">
                      <span>Easy Challenges</span>
                      <strong>
                        {easySolvedCount} / {easyChallenges.length} ({easyPercent}%)
                      </strong>
                    </div>
                    <div className="progress-track">
                      <div
                        className="progress-fill fill-easy"
                        style={{ width: `${easyPercent}%` }}
                      />
                    </div>
                  </div>

                  <div className="progress-bar-group">
                    <div className="progress-label-row">
                      <span>Medium Challenges</span>
                      <strong>
                        {mediumSolvedCount} / {mediumChallenges.length} ({mediumPercent}%)
                      </strong>
                    </div>
                    <div className="progress-track">
                      <div
                        className="progress-fill fill-medium"
                        style={{ width: `${mediumPercent}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="completed-list-column">
                  <h4>Challenge Completion Status</h4>
                  <p className="completed-hint">
                    Click any challenge below to open it in the workspace.
                  </p>
                  <div className="completion-grid">
                    {CODELAB_CHALLENGES.map((challenge) => {
                      const isSolved = solvedChallengeIds.includes(challenge.id)
                      return (
                        <button
                          key={challenge.id}
                          type="button"
                          className={`completion-item ${isSolved ? 'is-done' : ''}`}
                          onClick={() => handleSelectChallenge(challenge.id, true)}
                        >
                          <span className="completion-icon" aria-hidden="true">
                            {isSolved ? '✓' : '○'}
                          </span>
                          <span className="completion-title">{challenge.title}</span>
                          <span
                            className={`diff-badge diff-${challenge.difficulty.toLowerCase()}`}
                          >
                            {challenge.difficulty}
                          </span>
                        </button>
                      )
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Learning Tracks Section */}
        <section id="tracks" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <p className="section-kicker">Structured Learning</p>
                <h2>Developer Learning Tracks</h2>
              </div>
              <p className="section-desc">
                Filter by topic, bookmark your favorites, and inspect each
                step-by-step roadmap.
              </p>
            </div>

            <div className="tracks-toolbar">
              <input
                type="search"
                className="search-input"
                placeholder="Search tracks or tags (e.g. React, CSS, Vite)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search learning tracks"
              />

              <div className="filter-pills" role="group" aria-label="Filter by category">
                {categories.map((category) => (
                  <button
                    key={category}
                    type="button"
                    className={`filter-pill ${selectedCategory === category ? 'is-active' : ''}`}
                    onClick={() => setSelectedCategory(category)}
                  >
                    {category}
                  </button>
                ))}
                <button
                  type="button"
                  className={`filter-pill ${showBookmarksOnly ? 'is-active' : ''}`}
                  onClick={() => setShowBookmarksOnly((prev) => !prev)}
                >
                  Saved ({bookmarkedIds.length})
                </button>
              </div>
            </div>

            {filteredTracks.length === 0 ? (
              <div className="empty-state">
                <p>No tracks match your current search or filter.</p>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => {
                    setSearchQuery('')
                    setSelectedCategory('All')
                    setShowBookmarksOnly(false)
                  }}
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="tracks-grid">
                {filteredTracks.map((track) => {
                  const isSaved = bookmarkedIds.includes(track.id)
                  return (
                    <article key={track.id} className="card track-card">
                      <div className="track-meta">
                        <span className="badge badge-category">
                          {track.category}
                        </span>
                        <span className="badge badge-level">{track.level}</span>
                        <span className="track-duration">{track.duration}</span>
                      </div>

                      <h3>{track.title}</h3>
                      <p className="card-text">{track.description}</p>

                      <div className="tag-list">
                        {track.tags.map((tag) => (
                          <span key={tag} className="tag">
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="card-actions">
                        <button
                          type="button"
                          className="btn btn-secondary"
                          onClick={() => setSelectedTrack(track)}
                        >
                          View Roadmap
                        </button>
                        <button
                          type="button"
                          className={`btn btn-ghost ${isSaved ? 'is-bookmarked' : ''}`}
                          onClick={() => toggleBookmark(track.id)}
                        >
                          {isSaved ? '★ Saved' : '☆ Save'}
                        </button>
                      </div>
                    </article>
                  )
                })}
              </div>
            )}
          </div>
        </section>

        {/* Interactive Developer Mini-Tools Section */}
        <section id="tools" className="section section-alt">
          <div className="container">
            <div className="section-header">
              <div>
                <p className="section-kicker">Browser Utilities</p>
                <h2>Interactive DevZone Toolbox</h2>
              </div>
              <p className="section-desc">
                Handy client-side tools powered by React state — no server or
                API calls needed.
              </p>
            </div>

            <div className="tool-tabs" role="tablist" aria-label="Developer tools">
              <button
                type="button"
                role="tab"
                aria-selected={activeTool === 'json'}
                className={`tool-tab ${activeTool === 'json' ? 'is-active' : ''}`}
                onClick={() => setActiveTool('json')}
              >
                JSON Formatter
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTool === 'css'}
                className={`tool-tab ${activeTool === 'css' ? 'is-active' : ''}`}
                onClick={() => setActiveTool('css')}
              >
                CSS Shadow Studio
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTool === 'ideas'}
                className={`tool-tab ${activeTool === 'ideas' ? 'is-active' : ''}`}
                onClick={() => setActiveTool('ideas')}
              >
                Project Idea Generator
              </button>
            </div>

            <div className="tool-panel card">
              {activeTool === 'json' && (
                <div className="json-tool">
                  <div className="tool-controls">
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => handleFormatJson(true)}
                    >
                      Format Pretty
                    </button>
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => handleFormatJson(false)}
                    >
                      Minify JSON
                    </button>
                    <button
                      type="button"
                      className="btn btn-ghost"
                      onClick={() => {
                        setJsonInput(SAMPLE_JSON)
                        setJsonOutput('')
                        setJsonError('')
                      }}
                    >
                      Load Sample
                    </button>
                  </div>

                  <div className="json-grid">
                    <div>
                      <label className="field-label" htmlFor="json-input">
                        Input JSON
                      </label>
                      <textarea
                        id="json-input"
                        className="code-textarea"
                        value={jsonInput}
                        onChange={(e) => setJsonInput(e.target.value)}
                        rows={10}
                      />
                    </div>
                    <div>
                      <label className="field-label" htmlFor="json-output">
                        Formatted Output
                      </label>
                      {jsonError ? (
                        <div className="error-box" role="alert">
                          Invalid JSON: {jsonError}
                        </div>
                      ) : (
                        <textarea
                          id="json-output"
                          className="code-textarea"
                          value={
                            jsonOutput ||
                            'Click "Format Pretty" or "Minify JSON" to inspect output.'
                          }
                          readOnly
                          rows={10}
                        />
                      )}
                    </div>
                  </div>
                </div>
              )}

              {activeTool === 'css' && (
                <div className="css-tool-grid">
                  <div className="css-sliders">
                    <div className="slider-row">
                      <label htmlFor="shadow-x">
                        Horizontal Offset: <strong>{shadowX}px</strong>
                      </label>
                      <input
                        id="shadow-x"
                        type="range"
                        min="-30"
                        max="30"
                        value={shadowX}
                        onChange={(e) => setShadowX(Number(e.target.value))}
                      />
                    </div>

                    <div className="slider-row">
                      <label htmlFor="shadow-y">
                        Vertical Offset: <strong>{shadowY}px</strong>
                      </label>
                      <input
                        id="shadow-y"
                        type="range"
                        min="-30"
                        max="40"
                        value={shadowY}
                        onChange={(e) => setShadowY(Number(e.target.value))}
                      />
                    </div>

                    <div className="slider-row">
                      <label htmlFor="shadow-blur">
                        Blur Radius: <strong>{shadowBlur}px</strong>
                      </label>
                      <input
                        id="shadow-blur"
                        type="range"
                        min="0"
                        max="60"
                        value={shadowBlur}
                        onChange={(e) => setShadowBlur(Number(e.target.value))}
                      />
                    </div>

                    <div className="slider-row color-row">
                      <label htmlFor="shadow-color">Shadow Glow Color</label>
                      <input
                        id="shadow-color"
                        type="color"
                        value={shadowColor}
                        onChange={(e) => setShadowColor(e.target.value)}
                      />
                    </div>

                    <div className="css-output-bar">
                      <code>{generatedShadowCss}</code>
                      <button
                        type="button"
                        className="btn btn-primary"
                        onClick={handleCopyShadowCss}
                      >
                        {copiedCss ? 'Copied!' : 'Copy CSS'}
                      </button>
                    </div>
                  </div>

                  <div className="css-preview-stage">
                    <div
                      className="css-preview-box"
                      style={{
                        boxShadow: `${shadowX}px ${shadowY}px ${shadowBlur}px -6px ${shadowColor}66`,
                      }}
                    >
                      <span>Live Plain CSS Card</span>
                    </div>
                  </div>
                </div>
              )}

              {activeTool === 'ideas' && (
                <div className="idea-generator">
                  <div className="idea-header">
                    <div>
                      <span className="badge badge-category">
                        {currentIdea.difficulty}
                      </span>
                      <span className="badge badge-level">
                        {currentIdea.stack}
                      </span>
                    </div>
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={handleNextIdea}
                    >
                      Next Project Idea
                    </button>
                  </div>
                  <h3>{currentIdea.title}</h3>
                  <p className="card-text">{currentIdea.summary}</p>
                  <ul className="roadmap-list">
                    {currentIdea.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Community Board Section */}
        <section id="community" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <p className="section-kicker">Community Feed</p>
                <h2>Developer Tips &amp; Project Shares</h2>
              </div>
              <p className="section-desc">
                Upvote helpful tips or post your own project note (stored in
                memory for this session).
              </p>
            </div>

            <div className="community-grid">
              <form className="card post-form" onSubmit={handleAddPost}>
                <h3>Share a Tip or Project</h3>

                <label className="field-label" htmlFor="post-title">
                  Title
                </label>
                <input
                  id="post-title"
                  type="text"
                  className="text-input"
                  placeholder="e.g. Built a responsive navbar using Flexbox"
                  value={newPostTitle}
                  onChange={(e) => setNewPostTitle(e.target.value)}
                />

                <label className="field-label" htmlFor="post-category">
                  Category
                </label>
                <select
                  id="post-category"
                  className="text-input"
                  value={newPostCategory}
                  onChange={(e) => setNewPostCategory(e.target.value)}
                >
                  <option value="Showcase">Showcase</option>
                  <option value="Tip">Tip</option>
                  <option value="Question">Question</option>
                </select>

                <label className="field-label" htmlFor="post-description">
                  Details
                </label>
                <textarea
                  id="post-description"
                  className="text-input"
                  rows={4}
                  placeholder="Share what you built, learned, or want feedback on..."
                  value={newPostDescription}
                  onChange={(e) => setNewPostDescription(e.target.value)}
                />

                {formNotice && <p className="form-notice">{formNotice}</p>}

                <button type="submit" className="btn btn-primary full-width">
                  Publish to Feed
                </button>
              </form>

              <div className="posts-list">
                {posts.map((post) => {
                  const hasVoted = votedPostIds.includes(post.id)
                  return (
                    <article key={post.id} className="card post-card">
                      <button
                        type="button"
                        className={`vote-btn ${hasVoted ? 'is-voted' : ''}`}
                        onClick={() => handleVotePost(post.id)}
                        aria-label={`Upvote ${post.title}`}
                      >
                        <span className="vote-arrow">▲</span>
                        <span>{post.votes}</span>
                      </button>

                      <div className="post-body">
                        <div className="post-meta">
                          <span className="badge badge-category">
                            {post.category}
                          </span>
                          <span>
                            {post.author} · {post.role} · {post.timeAgo}
                          </span>
                        </div>
                        <h3>{post.title}</h3>
                        <p className="card-text">{post.description}</p>
                      </div>
                    </article>
                  )
                })}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <div>
            <span className="brand-mark">&lt;/&gt;</span>{' '}
            <strong>DevZone &amp; DevZone CodeLab</strong> — Built with React, Vite &amp; Plain CSS
          </div>
          <div className="footer-links">
            <a href="#home">Top</a>
            <a href="#codelab">CodeLab</a>
            <a href="#tracks">Tracks</a>
            <a href="#tools">Tools</a>
            <a href="#community">Community</a>
          </div>
        </div>
      </footer>

      {/* Roadmap Modal */}
      {selectedTrack && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="roadmap-title"
          onClick={() => setSelectedTrack(null)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <span className="badge badge-category">
                  {selectedTrack.category}
                </span>
                <h3 id="roadmap-title">{selectedTrack.title}</h3>
              </div>
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => setSelectedTrack(null)}
                aria-label="Close roadmap modal"
              >
                ✕
              </button>
            </div>
            <p className="card-text">{selectedTrack.description}</p>
            <h4>Step-by-Step Roadmap</h4>
            <ol className="roadmap-list">
              {selectedTrack.roadmap.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  if (!bookmarkedIds.includes(selectedTrack.id)) {
                    toggleBookmark(selectedTrack.id)
                  }
                  setSelectedTrack(null)
                }}
              >
                {bookmarkedIds.includes(selectedTrack.id)
                  ? 'Already Saved'
                  : 'Save This Track'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Join DevZone Modal */}
      {isJoinOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="join-title"
          onClick={() => setIsJoinOpen(false)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 id="join-title">Join the DevZone Community</h3>
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => setIsJoinOpen(false)}
                aria-label="Close join modal"
              >
                ✕
              </button>
            </div>

            {joinedSuccess ? (
              <div className="join-success">
                <p>
                  Welcome to DevZone! Registered <strong>{memberEmail}</strong>{' '}
                  ({memberRole}) for this local session.
                </p>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => setIsJoinOpen(false)}
                >
                  Start Exploring
                </button>
              </div>
            ) : (
              <form onSubmit={handleJoinSubmit} className="join-form">
                <p className="card-text">
                  Frontend demo signup — no backend or database is connected.
                </p>
                <label className="field-label" htmlFor="member-email">
                  Email Address
                </label>
                <input
                  id="member-email"
                  type="email"
                  required
                  className="text-input"
                  placeholder="you@example.com"
                  value={memberEmail}
                  onChange={(e) => setMemberEmail(e.target.value)}
                />

                <label className="field-label" htmlFor="member-role">
                  Primary Focus
                </label>
                <select
                  id="member-role"
                  className="text-input"
                  value={memberRole}
                  onChange={(e) => setMemberRole(e.target.value)}
                >
                  <option value="Frontend Developer">Frontend Developer</option>
                  <option value="Full-Stack Learner">Full-Stack Learner</option>
                  <option value="UI/UX Engineer">UI/UX Engineer</option>
                </select>

                <button type="submit" className="btn btn-primary full-width">
                  Create Local Profile
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default App
