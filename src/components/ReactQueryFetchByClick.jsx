import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import React from "react";
import { Link } from "react-router-dom";

const fetchPosts = () => {
  return axios.get("http://localhost:3001/posts");
};

const ReactQueryFetchByClick = () => {
  const { data, isLoading, isFetching, isError, error, refetch } = useQuery({
    queryKey: ["posts"],
    queryFn: () => fetchPosts(),
    enabled: false,
  });

  if (isLoading) {
    return <p>Loading...</p>;
  }

  if (isError) {
    return <p>Error in Fetching Data: {error.message}</p>;
  }

  console.log("Is Loading: ", isLoading);
  console.log("Is Fetching: ", isFetching);

  return (
    <div className="container">
      ReactQueryFetchByClick
      <ul className="posts">
        {data?.data?.map((post) => (
          <Link key={post.id} to={`/react-query-fetch/${post.id}`}>
            {" "}
            <li className="post">{post.title}</li>
          </Link>
        ))}
      </ul>
      <button onClick={refetch}>Load Data</button>
    </div>
  );
};

export default ReactQueryFetchByClick;
