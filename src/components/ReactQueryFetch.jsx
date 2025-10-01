import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import React from "react";

const fetchPosts = () => {
  return axios.get("http://localhost:3001/posts");
};

const ReactQueryFetch = () => {
  const { data, isLoading, isFetching, isError, error } = useQuery({
    queryKey: ["posts"],
    queryFn: () => fetchPosts(),
    // staleTime: 5000, // 5 minutes
    // refetchInterval: 1000, // 10 minutes
    // refetchIntervalInBackground: true, // refetch every 10 seconds in the background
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
      ReactQueryFetch
      <ul className="posts">
        {data?.data?.map((post) => (
          <li key={post.id} className="post">
            {post.title}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ReactQueryFetch;
