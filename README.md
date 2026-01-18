**Disclaimers**

* Due to my hectic schedule last few weeks(including weekends) I needed to request additional time to finish this project.
* Card component only renders `poster`, `rating` and `Movie Title` as these were the only notable information I was receiving from the backend API.
* I work with design teams to receive designs and convert those designs into working frontend applications and websites. Since this project had mostly text based instructions without providing any design for me to build this project for that reason my main focus was the UX part such as real time search and filter features etc.

# Folder structure

Below is the entire folder structure.

```
├── README.md
├── src
│   ├── app
│   │   ├── favicon.ico
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── page.module.css
│   │   ├── page.tsx
│   │   └── vars.css
│   ├── components
│   │   ├── Filter
│   │   │   ├── Filter.tsx
│   │   │   ├── index.tsx
│   │   │   └── styles.module.css
│   │   ├── Genre
│   │   │   ├── constants.ts
│   │   │   ├── Genre.tsx
│   │   │   ├── hooks
│   │   │   │   └── useFilterGenreBased.tsx
│   │   │   ├── index.tsx
│   │   │   └── styles.module.css
│   │   ├── Header
│   │   │   ├── Header.tsx
│   │   │   ├── index.tsx
│   │   │   └── styles.module.css
│   │   ├── MoviesList
│   │   │   ├── components
│   │   │   │   ├── Card
│   │   │   │   │   ├── Card.tsx
│   │   │   │   │   ├── components
│   │   │   │   │   │   ├── CardFigcaption
│   │   │   │   │   │   │   ├── CardFigcaption.tsx
│   │   │   │   │   │   │   ├── index.tsx
│   │   │   │   │   │   │   └── styles.module.css
│   │   │   │   │   │   ├── CardPoster
│   │   │   │   │   │   │   ├── CardPoster.tsx
│   │   │   │   │   │   │   ├── index.tsx
│   │   │   │   │   │   │   ├── styles.module.css
│   │   │   │   │   │   │   └── types.ts
│   │   │   │   │   │   ├── CardRatings
│   │   │   │   │   │   │   ├── CardRatings.tsx
│   │   │   │   │   │   │   ├── constants.ts
│   │   │   │   │   │   │   ├── index.tsx
│   │   │   │   │   │   │   ├── styles.module.css
│   │   │   │   │   │   │   └── types.ts
│   │   │   │   │   │   └── CardTitle
│   │   │   │   │   │       ├── CardTitle.tsx
│   │   │   │   │   │       ├── index.tsx
│   │   │   │   │   │       └── styles.module.css
│   │   │   │   │   ├── index.tsx
│   │   │   │   │   ├── styles.module.css
│   │   │   │   │   └── types.ts
│   │   │   │   ├── EmptyState
│   │   │   │   │   ├── EmptyState.tsx
│   │   │   │   │   ├── index.tsx
│   │   │   │   │   └── styles.module.css
│   │   │   │   └── Pagination
│   │   │   │       ├── hooks
│   │   │   │       │   └── usePagination.tsx
│   │   │   │       ├── index.tsx
│   │   │   │       ├── Pagination.tsx
│   │   │   │       └── styles.module.css
│   │   │   ├── hooks
│   │   │   │   └── useFetchMoviesList.tsx
│   │   │   ├── index.tsx
│   │   │   ├── MoviesList.tsx
│   │   │   └── styles.module.css
│   │   └── Search
│   │       ├── hooks
│   │       │   └── useSearch.tsx
│   │       ├── index.tsx
│   │       ├── Search.module.css
│   │       └── Search.tsx
│   ├── Providers
│   │   └── TanstackProvider
│   │       ├── index.tsx
│   │       └── TanstackProvider.tsx
│   ├── types
│   │   └── types.ts
│   └── utils
│       ├── fetchMoviesList.tsx
│       └── token
│           └── index.tsx
└── tsconfig.json
```

## Techstack

1. React
2. Next.js
3. TypeScript
4. Nuqs
5. React Query/TanStack Query
6. Git
7. Github
8. Axios
9. Cursor AI

## Introduction

I decided `vite` to scaffold my project because it provides better developer experience due to lightning fast `dev` environment and `build` process etc. Secondly, it is already used in several production level projects by many startups therefore which echoes reliability.

There are 3 main folders that, IMHO, to be taken into consideration during evaluation which are following.

1. app
2. components
3. utils

### components

Entire Filter page is divided into components and each component's logic is implemented in its particular `hook` inside `hooks` folder. Large component i.e. `Card` is sub-divided into small cards following `composition pattern`.

Instead of using React local states, I decided to use `url` as a state management tool using `nuqs` tool.

I decided to use `React Query` for interact with backend API. To boost real time search performance I decided to use `React Query's` `debounce` utility function.

When it comes to styles I went for CSS modules rather than choosing any existing design system or CSS libs such as MUI or Tailwind CSS.

### app

`app` folder has only one page as it is the only requirement according to the `coding exercise`. 

### Utils

Utils folder only has two utility functions. `token` folder fetches token from server and store it into local storage. `fetchMoviesList` is where I make API calls using `axios` library.

## Exercise Questions' Answers

○ Highlight something in your project that you thought was especially interesting or significant to your overall implementation.
  I believe real-time search using `React Query/TanStack Query` and `URL` as a state management using `nuqs` were significant for my implementation.

○ Tell us what you are most pleased or proud of with your implementation.
  My answer would be the same to previous question which is `real-time` search with improved performance.

○ Given more time, what next feature or improvement would you like to add to your project?
  I want add more filters such as filter based on `celebs'` names, behined the camera team members such as directors and producers names etc.

## How to run

To install dependencies use below commands.

```bash
cd filter-movies
pnpm install
```

To run locally.

```bash
yarn dev
```

## Here is how it looks like.

[![Watch Demo](https://raw.githubusercontent.com/zafar-saleem/filter-movies/main/screenshots/filter-movies.png)](https://www.youtube.com/watch?v=q3R6vFs4R2U)
