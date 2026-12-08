import { PostType } from "../Type/type";

export const postData: PostType[] = [
  {
    id: 1,
    title: "Getting Started with React",
    body: "React is a popular JavaScript library for building user interfaces using reusable components.",
    author: "John",
    date: "2026-01-20",
    comments: [
      { id: 1, text: "Great explanation!", username: "Alice" },
      { id: 2, text: "Very helpful article.", username: "David" },
    ],
  },
  {
    id: 2,
    title: "Understanding TypeScript",
    body: "TypeScript adds static typing to JavaScript and helps developers write safer and more maintainable code.",
    author: "Sarah",
    date: "2026-01-21",
    comments: [
      { id: 3, text: "TypeScript is amazing.", username: "Mike" },
      { id: 4, text: "Thanks for sharing!", username: "Emma" },
    ],
  },
  {
    id: 3,
    title: "Introduction to Next.js",
    body: "Next.js is a React framework that provides server-side rendering, routing, and many powerful features.",
    author: "David",
    date: "2026-01-22",
    comments: [
      { id: 5, text: "Next.js is powerful.", username: "Alex" },
      { id: 6, text: "Waiting for more tutorials.", username: "Sophia" },
    ],
  },
  {
    id: 4,
    title: "Learning Tailwind CSS",
    body: "Tailwind CSS is a utility-first CSS framework that helps developers build responsive designs quickly.",
    author: "Emma",
    date: "2026-01-23",
    comments: [
      { id: 7, text: "Love Tailwind CSS!", username: "Chris" },
      { id: 8, text: "Clean and simple.", username: "Olivia" },
    ],
  },
  {
    id: 5,
    title: "React Hook Form Tutorial",
    body: "React Hook Form makes form handling easy and improves performance by minimizing unnecessary re-renders.",
    author: "Michael",
    date: "2026-01-24",
    comments: [
      { id: 9, text: "Very useful library.", username: "Daniel" },
      { id: 10, text: "Great tutorial!", username: "Sophia" },
    ],
  },
  {
    id: 6,
    title: "Understanding TanStack Query",
    body: "TanStack Query simplifies server-state management with caching, background refetching, and mutations.",
    author: "Olivia",
    date: "2026-01-25",
    comments: [
      { id: 11, text: "Best data fetching library.", username: "James" },
      { id: 12, text: "Please share more examples.", username: "Alice" },
    ],
  },
  {
    id: 7,
    title: "Redux Toolkit for Beginners",
    body: "Redux Toolkit provides a simple and efficient way to manage global application state in React projects.",
    author: "James",
    date: "2026-01-26",
    comments: [
      { id: 13, text: "Redux is easier now.", username: "Emma" },
      { id: 14, text: "Nice explanation.", username: "David" },
    ],
  },
  {
    id: 8,
    title: "Introduction to JavaScript ES6",
    body: "ES6 introduced modern JavaScript features like arrow functions, destructuring, promises, and modules.",
    author: "Alice",
    date: "2026-01-27",
    comments: [
      { id: 15, text: "JavaScript is interesting.", username: "Mike" },
      { id: 16, text: "Learned something new.", username: "Chris" },
    ],
  },
  {
    id: 9,
    title: "Building Responsive Websites",
    body: "Responsive web design ensures websites look good and work properly on mobile, tablet, and desktop devices.",
    author: "Daniel",
    date: "2026-01-28",
    comments: [
      { id: 17, text: "Responsive design matters.", username: "Olivia" },
      { id: 18, text: "Very informative.", username: "John" },
    ],
  },
  {
    id: 10,
    title: "Understanding REST APIs",
    body: "REST APIs allow frontend applications to communicate with backend services using HTTP methods.",
    author: "Sophia",
    date: "2026-01-29",
    comments: [
      { id: 19, text: "API concepts are clear now.", username: "James" },
      { id: 20, text: "Thanks for this post!", username: "Sarah" },
    ],
  },
]