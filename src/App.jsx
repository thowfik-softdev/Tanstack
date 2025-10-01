import { useState } from "react";
import "./App.css";
import { BrowserRouter, NavLink, Route, Routes } from "react-router-dom";
import Home from "./components/Home";
import RegularFetch from "./components/RegularFetch";
import ReactQueryFetch from "./components/ReactQueryFetch";
import ReactQueryFetchByClick from "./components/ReactQueryFetchByClick";
import ReactQueryById from "./components/ReactQueryById";
import PaginatedQueries from "./components/PaginatedQueries";
import InfiniteQueries from "./components/InfiniteQueries";
import InfiniteQueriesScroll from "./components/InfiniteQueriesScroll";
import UseQueryDemo from "./components/UseQueryDemo";

function App() {
  return (
    <>
      <BrowserRouter>
        <nav className="navbar">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/regular">Regular</NavLink>
          <NavLink to="/react-query-fetch">ReactQueryFetch</NavLink>
          <NavLink to="/react-query-by-click">ReactQueryFetchByClick</NavLink>
          <NavLink to="/react-paginated">Pagination</NavLink>
          <NavLink to="/infinite-scroll-1">Infinite</NavLink>
          <NavLink to="/infinite-scroll-2">Infinite Scroll</NavLink>
          <NavLink to="/react-query">useQueriesDemo</NavLink>
        </nav>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/regular" element={<RegularFetch />} />
          <Route path="/react-query-fetch" element={<ReactQueryFetch />} />
          <Route
            path="/react-query-fetch/:postId"
            element={<ReactQueryById />}
          />
          <Route
            path="/react-query-by-click"
            element={<ReactQueryFetchByClick />}
          />
          <Route path="/react-paginated" element={<PaginatedQueries />} />
          <Route path="/infinite-scroll-1" element={<InfiniteQueries />} />
          <Route
            path="/infinite-scroll-2"
            element={<InfiniteQueriesScroll />}
          />{" "}
          <Route path="/react-query" element={<UseQueryDemo />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;

/*     {
      "id": "4",
      "title": "Understanding RESTful APIs",
      "body": "Building and consuming APIs in fullstack projects."
    },
    {
      "id": "5",
      "title": "Database Basics with MongoDB",
      "body": "Storing and retrieving data efficiently with NoSQL."
    },
    {
      "id": "6",
      "title": "Working with Express.js",
      "body": "Building backend services and APIs with Node.js framework."
    },
    {
      "id": "7",
      "title": "Frontend Development with React",
      "body": "Creating dynamic user interfaces with reusable components."
    },
    {
      "id": "8",
      "title": "State Management with Redux",
      "body": "Handling complex app state in large-scale applications."
    },
    {
      "id": "9",
      "title": "Authentication and Security",
      "body": "Implementing user authentication and securing web apps."
    },
    {
      "id": "10",
      "title": "Deployment Strategies",
      "body": "Deploying fullstack applications to production environments."
    },
    {
      "id": "11",
      "title": "Version Control with Git",
      "body": "Collaborating on code and tracking changes using Git."
    },
    {
      "id": "12",
      "title": "Responsive Web Design",
      "body": "Creating websites that work seamlessly across devices."
    },
    {
      "id": "13",
      "title": "Introduction to TypeScript",
      "body": "Enhancing JavaScript with static typing for scalable projects."
    },
    {
      "id": "14",
      "title": "GraphQL vs REST",
      "body": "Choosing the right API design for modern applications."
    },
    {
      "id": "15",
      "title": "Testing in JavaScript",
      "body": "Ensuring application quality with unit and integration tests."
    },
    {
      "id": "16",
      "title": "Performance Optimization",
      "body": "Techniques to make web applications faster and smoother."
    },
    {
      "id": "17",
      "title": "Containerization with Docker",
      "body": "Simplifying deployment with lightweight containers."
    },
    {
      "id": "18",
      "title": "Continuous Integration and Deployment",
      "body": "Automating testing and deployment pipelines."
    },
    {
      "id": "19",
      "title": "Microservices Architecture",
      "body": "Breaking down monolithic apps into smaller services."
    },
    {
      "id": "20",
      "title": "Future of Web Development",
      "body": "Exploring trends like serverless, AI, and edge computing."
    },
    {
      "title": "Sample Title",
      "body": "Sample Body",
      "id": "AVAeMdn"
    } */
