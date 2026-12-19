import HelloWorld from './examples/01-hello-world.jsx'
import FirstComponent from './examples/02-first-component.jsx'
import NestedComponents from './examples/03-nested-components.jsx'
import JsxRules from './examples/04-jsx-rules.jsx'
import JsxExpressions from './examples/05-jsx-expressions.jsx'
import ImportExport from './examples/06-import-export.jsx'
import VanillaVsReact from './examples/07-vanilla-vs-react.jsx'
import CommonMistakes from './examples/08-common-mistakes.jsx'
import Reuse from './examples/09-reuse.jsx'
import JsxUnderTheHood from './examples/10-jsx-under-the-hood.jsx'
import Styling from './examples/11-styling.jsx'

import Ex1AboutMe from './exercises/Ex1AboutMe.jsx'
import Ex2ProfileCard from './exercises/Ex2ProfileCard.jsx'
import Ex3HtmlToJsx from './exercises/Ex3HtmlToJsx.jsx'
import Ex4Pricing from './exercises/Ex4Pricing.jsx'

import S1 from './solutions/s1/Ex1AboutMe.jsx'
import S2 from './solutions/s2/Ex2ProfileCard.jsx'
import S3 from './solutions/s3/Ex3HtmlToJsx.jsx'
import S4 from './solutions/s4/Ex4Pricing.jsx'

import DigitalCard from './mini-project/DigitalCard.jsx'

export const groups = [
  {
    title: 'Examples',
    items: [
      { id: '01', title: '1. Hello World', note: 'The smallest component', Component: HelloWorld },
      { id: '02', title: '2. First component', note: 'Define it, use it many times', Component: FirstComponent },
      { id: '03', title: '3. Nested components', note: 'The component tree', Component: NestedComponents },
      { id: '04', title: '4. JSX rules', note: 'Single root, className, closed tags, camelCase', Component: JsxRules },
      { id: '05', title: '5. JavaScript inside JSX', note: 'Curly braces, conditions, styles', Component: JsxExpressions },
      { id: '06', title: '6. import and export', note: 'default vs named', Component: ImportExport },
      { id: '07', title: '7. Why React? (Imperative vs Declarative)', note: 'The same counter, two ways', Component: VanillaVsReact },
      { id: '08', title: '8. Most common mistakes', note: 'Correct version + the mistake in a comment', Component: CommonMistakes },
      { id: '09', title: '9. Reuse (and its limit)', note: 'Intro to props', Component: Reuse },
      { id: '10', title: '10. JSX under the hood', note: 'What JSX turns into (createElement)', Component: JsxUnderTheHood },
      { id: '11', title: '11. Styling components', note: 'Global CSS, CSS Modules, inline styles', Component: Styling },
    ],
  },
  {
    title: 'Exercises (start here)',
    items: [
      { id: 'ex1', title: 'Exercise 1 - About me', note: 'Level 1', Component: Ex1AboutMe },
      { id: 'ex2', title: 'Exercise 2 - ProfileCard', note: 'Level 2', Component: Ex2ProfileCard },
      { id: 'ex3', title: 'Exercise 3 - HTML to JSX', note: 'Level 2', Component: Ex3HtmlToJsx },
      { id: 'ex4', title: 'Exercise 4 - Pricing page', note: 'Challenge', Component: Ex4Pricing },
    ],
  },
  {
    title: 'Part project',
    items: [
      { id: 'card', title: 'Digital Business Card', note: 'The main project of the course', Component: DigitalCard },
    ],
  },
  {
    title: 'Solutions (after you tried on your own!)',
    items: [
      { id: 's1', title: 'Solution 1', Component: S1 },
      { id: 's2', title: 'Solution 2', Component: S2 },
      { id: 's3', title: 'Solution 3', Component: S3 },
      { id: 's4', title: 'Solution 4', Component: S4 },
      { id: 'vanilla', title: 'Counter with plain JavaScript', href: '/vanilla-counter.html', note: 'A separate HTML page' },
    ],
  },
]
