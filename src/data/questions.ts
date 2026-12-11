export interface QuizQuestion {
  id: string;
  topic: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'dom-selection',
    topic: 'DOM Selection',
    prompt: 'Which method returns the first element in the document that matches a specified CSS selector?',
    options: [
      'document.getElementById()',
      'document.querySelector()',
      'document.querySelectorAll()',
      'document.getElementsByTagName()',
    ],
    correctIndex: 1,
    explanation:
      'querySelector() accepts any CSS selector and returns the first matching Element, or null if none match.',
  },
  {
    id: 'event-handling',
    topic: 'Event Handling',
    prompt: 'Which method attaches an event handler to an element without overwriting existing listeners?',
    options: [
      'element.onclick =',
      'element.attachListener()',
      'element.addEventListener()',
      'element.bindEvent()',
    ],
    correctIndex: 2,
    explanation:
      'addEventListener() registers multiple independent handlers on the same event without replacing prior ones.',
  },
  {
    id: 'dom-manipulation',
    topic: 'DOM Manipulation',
    prompt: 'Which property updates only the plain text inside an element without parsing HTML tags?',
    options: [
      'element.innerHTML',
      'element.textContent',
      'element.outerHTML',
      'element.insertAdjacentHTML',
    ],
    correctIndex: 1,
    explanation:
      'textContent treats its value as raw text rather than HTML markup, preventing accidental DOM injection.',
  },
  {
    id: 'array-methods',
    topic: 'Array Methods',
    prompt: 'Which array method creates a new array with the results of calling a function on every element?',
    options: [
      'Array.prototype.forEach()',
      'Array.prototype.filter()',
      'Array.prototype.map()',
      'Array.prototype.reduce()',
    ],
    correctIndex: 2,
    explanation:
      'map() transforms each item and returns a new array of the same length, leaving the original untouched.',
  },
  {
    id: 'scope-variables',
    topic: 'Scope & Variables',
    prompt: 'Which keyword declares a block-scoped variable that cannot be reassigned after initialization?',
    options: ['var', 'let', 'const', 'static'],
    correctIndex: 2,
    explanation:
      'const creates a block-scoped binding whose reference cannot be reassigned once initialized.',
  },
];
