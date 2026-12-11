# JavaScript Fundamentals Quiz

An interactive quiz application built with React, TypeScript, and Vite.
It helps users test their understanding of core JavaScript concepts
through multiple-choice questions, answer feedback, and a final results
review.

## Features

-   Multiple-choice JavaScript quiz.
-   Questions covering DOM selection, event handling, DOM manipulation,
    array methods, and scope and variables.
-   Answer selection and validation before continuing.
-   Feedback and explanations after checking an answer.
-   Question progress indicator.
-   Final score calculation.
-   Review of submitted answers and correct answers.
-   Retake option to start the quiz again.
-   Responsive interface.

## Technologies Used

-   React
-   TypeScript
-   Vite
-   Tailwind CSS
-   HTML5 and CSS

## Project Structure

``` text
javascript-fundamentals-quiz/
├── src/
│   ├── components/
│   │   ├── QuestionCard.tsx
│   │   ├── QuizHeader.tsx
│   │   └── ResultCard.tsx
│   ├── data/
│   │   └── questions.ts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Run the Project Locally

### Prerequisites

-   Node.js (use a current LTS release)
-   npm

### Installation

1.  Clone this repository:

    ``` bash
    git clone https://github.com/khanxstack/javascript-fundamentals-quiz.git
    ```

2.  Move into the project directory:

    ``` bash
    cd javascript-fundamentals-quiz
    ```

3.  Install the dependencies:

    ``` bash
    npm install
    ```

4.  Start the development server:

    ``` bash
    npm run dev
    ```

5.  Open the local URL printed in the terminal. The Vite development
    server is configured to use port `3000`.

## Build for Production

To create an optimized production build, run:

``` bash
npm run build
```

The generated website files will be placed in the `dist/` directory.

To preview the production build locally, run:

``` bash
npm run preview
```

## Deployment

This project uses Vite, so it must be built before hosting as a static
website.

For GitHub Pages deployment:

1.  Configure the Vite `base` option to match the repository path. For
    this repository, use:

    ``` ts
    base: '/javascript-fundamentals-quiz/',
    ```

    Add this inside the object returned by `defineConfig` in
    `vite.config.ts`.

2.  Push the project source files to the `main` branch.

3.  In the GitHub repository, open **Settings → Pages**.

4.  Set the deployment source to **GitHub Actions**.

5.  Add a GitHub Actions workflow that installs dependencies, runs
    `npm run build`, uploads the `dist` directory, and deploys it to
    GitHub Pages.

After a successful deployment, the expected URL is:

**Live Demo:**
https://khanxstack.github.io/javascript-fundamentals-quiz/

The live demo will become available only after GitHub Pages deployment
has completed successfully.

## Quiz Topics

1.  DOM Selection
2.  Event Handling
3.  DOM Manipulation
4.  Array Methods
5.  Scope & Variables

## Author

**Ghulam Mohammed Khan Asim**

GitHub: [@khanxstack](https://github.com/khanxstack)
