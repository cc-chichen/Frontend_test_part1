// QUESTION 1

/**
 * Q1. Sort array by principle ('firstName' + 'lastName' + 'customerID')
 */
function sortUserName(users) {
  return users.sort((a, b) => {
    const sortKeyA =
      (a.firstName || '') + (a.lastName || '') + (a.customerID || '');
    const sortKeyB =
      (b.firstName || '') + (b.lastName || '') + (b.customerID || '');
    return sortKeyA.localeCompare(sortKeyB);
  });
}

/**
 * Q2. Sort by profession with priority:
 * 'systemAnalytics' > 'engineer' > 'productOwner' > 'freelancer' > 'student'
 */
function sortByType(users) {
  const professionOrder = {
    systemAnalytics: 5,
    engineer: 4,
    productOwner: 3,
    freelancer: 2,
    student: 1,
  };

  return users.sort((a, b) => {
    const orderA = professionOrder[a.profession] || 0;
    const orderB = professionOrder[b.profession] || 0;
    return orderB - orderA;
  });
}

// QUESTION 2

// Q1 Ans
// The color: blue doesn't work on the first list because of CSS specificity.

// Current CSS:
// .container .shop-list li.item { color: green; }
// .container .shop-list .item { color: blue; }

// The first rule has higher specificity (includes li tag), so green wins.

// Fix options:
// 1. Increase specificity: .container .shop-list ol.item { color: blue; }
// 2. Use !important: .container .shop-list .item { color: blue !important; }
// 3. Be more specific: .container ol.shop-list .item { color: blue; }

// Q2 Ans
//  Every other line background:
// for odd items:
// .container .shop-list li.item:nth-child(odd) {
//     background-color: #f0f0f0;
// }
// for even items:
// .container .shop-list li.item:nth-child(even) {
//     background-color: #f0f0f0;
// }

// QUESTION 3
/**
 * Q3. Function to get unique values from array
 */
function getUniqueNumber(items) {
  const uniqueValues = [...new Set(items)];
  console.log('Unique values:', uniqueValues);
  return uniqueValues;
}

// QUESTION 4
// Virtual DOM is a JavaScript representation of the actual DOM (Document Object Model)
// kept in memory and synced with the "real" DOM through a process called reconciliation.

// Purpose and Problems it Solves:
// 1. Performance:
//    - Direct DOM manipulation is slow and expensive
//    - Virtual DOM allows batching updates and calculating minimal changes
//    - Only updates parts of the DOM that actually changed

// 2. Predictability:
//    - Makes UI updates more predictable and easier to reason about
//    - Declarative programming model instead of imperative DOM manipulation

// 3. Cross-Browser Compatibility:
//    - Abstracts away browser-specific DOM APIs
//    - Consistent behavior across different browsers

// 4. Developer Experience:
//    - Enables features like hot reloading
//    - Better debugging tools and error boundaries

// QUESTION 5
// Never Type:
// 1. Represents values that never occur
// 2. Functions that never return (throw errors or infinite loops)
// 3. Bottom type - no values can be assigned to never
// 4. Used for exhaustive checks and unreachable code

// The key differences between void and never types are:
// 1. void can be assigned undefined, never cannot be assigned anything
// 2. void functions complete execution, never functions don't complete
// 3. void is "no useful return value", never is "never returns"
// 4. never is useful for exhaustive type checking and error handling

// QUESTION 6
// Normal Website:
// Advantages:
// 1. Faster initial load (no framework overhead)
// 2. Complete control over every aspect
// 3. Easier to understand for beginners
// 4. Better for simple, static content
// 5. No build process needed

// Disadvantages:
// 1. Manual DOM manipulation (verbose, error-prone)
// 2. No component reusability
// 3. Difficult state management
// 4. No built-in routing
// 5. Hard to maintain as complexity grows
// 6. Browser compatibility issues

// Framework-Based Website:
// Advantages:
// 1. Component-based architecture
// 2. Easier to reason about
// 3. Built-in state management
// 4. Ecosystem of tools and libraries
// 5. Routing and navigation built-in

// Disadvantages:
// 1. Framework dependency and lock-in
// 2. Build process required

// When to use each:
// Vanilla: Simple websites, landing pages, minimal interactivity
// Framework: Complex applications, Single-Page Applications, team development, long-term maintenance

// QUESTION 7
// React uses the component's position in the tree and its type to determine if it should
// preserve state or create a new component instance. Since both Alice and Bob use the same
// TaskCounter component in the same position, React treats them as the same component.

// Solution:
// Use key prop:
// {isPersonAlice ? (
//     <TaskCounter key="alice" name="Alice" />
// ) : (
//     <TaskCounter key="bob" name="Bob" />
// )}

// QUESTION 8:
// 1. todos is an array, not an object
// 2. todo.completed = !todo.completed;
//    setTodos(todos);
//    Directly mutating state object
// 3. value1 is not defined
//    setSumPoints(parseInt(value1) + parseInt(e.target.value));
// 4. basePoints is state, not a setter function
// 5. Calls function immediately instead of passing reference:
//    onClick={toggleTodo(id)}
// 6. Only showing first todo item

// Improved TodoList component:
const [todos, setTodos] = useState([
  { id: 1, text: '學習 React', completed: false, studyPoint: 3 },
  { id: 2, text: '建立專案', completed: false, studyPoint: 1 },
]);
const [basePoints, setBasePoints] = useState(3);

const toggleTodo = (id) => {
  setTodos((ts) =>
    ts.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
  );
};

const sumPoints =
  Number(basePoints) +
  todos
    .filter((t) => t.completed)
    .reduce((acc, t) => acc + Number(t.studyPoint || 0), 0);

return (
  <div>
    <label>
      基礎點數：
      <input
        type="number"
        value={basePoints}
        onChange={(e) => setBasePoints(Number(e.target.value) || 0)}
      />
    </label>

    <ul>
      {todos.map(({ id, text, completed, studyPoint }) => (
        <li key={id}>
          <p>課程名稱：{text}</p>
          <p>學習點數：{studyPoint}</p>
          <p>完成：{completed ? '是' : '否'}</p>
          <button onClick={() => toggleTodo(id)}>
            {completed ? '標記為未完成' : '標記為完成'}
          </button>
        </li>
      ))}
    </ul>

    <p>總累積點數：{sumPoints}</p>
  </div>
);

// QUESTION 9:
// The code shows prop drilling where name and age are passed through multiple 
// component levels, making it hard to maintain.

// Improvement solutions: Use React Context
const PersonContext = createContext({ name: '', age: 0 });

export default function ParentComponent() {
  const [name, setName] = useState('Naro');
  const [age, setAge] = useState(12);

  return (
    <PersonContext.Provider value={{ name, age }}>
      <ChildComponent />
    </PersonContext.Provider>
  );
}

function ChildComponent() {
  const { name, age } = useContext(PersonContext);
  return (
    <div>
      <p>Name: {name}</p>
      <p>Age: {age}</p>
      <GrandchildComponent />
    </div>
  );
}

function GrandchildComponent() {
  const { name, age } = useContext(PersonContext);
  return (
    <div>
      <p>Name: {name}</p>
      <p>Age: {age}</p>
    </div>
  );
}


// QUESTION 10:
//Use useRef and forwardRef to focus input from parent component
import { useRef, forwardRef } from 'react';

function SearchButton({ onSearchClick }) {
    return (
        <button onClick={onSearchClick}>Search</button>
    );
}

const SearchInput = forwardRef((ref) => {
    return (
        <input ref={ref} placeholder="Search..." />
    );
});

export default function Page() {
    const inputRef = useRef(null);

    const handleSearchClick = () => {
        if (inputRef.current) {
            inputRef.current.focus();
        }
    };

    return (
        <>
            <nav>
                <SearchButton onSearchClick={handleSearchClick} />
            </nav>
            <SearchInput ref={inputRef} />
        </>
    );
}
