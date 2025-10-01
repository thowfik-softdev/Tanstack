import { useQueries } from "@tanstack/react-query";
import axios from "axios";
import React, { use } from "react";

const fetchPostById = async (id) => {
  const response = await axios.get(`http://localhost:3001/posts/${id}`);
  return response.data;
};

const MultiplePosts = ({ postIds }) => {
  const postQueries = useQueries({
    queries: postIds.map((id) => ({
      queryKey: ["posts", id],
      queryFn: () => fetchPostById(id),
    })),
  });

  return (
    <div>
      {postQueries.map((query, i) => {
        if (query.isLoading) {
          return <p key={i}>Loading post {postIds[i]}...</p>;
        }

        if (query.isError) {
          return <p key={i}>Error loading post {postIds[i]}</p>;
        }

        return (
          <div key={postIds[i]} className="posts">
            <div className="post">
              <h4>Post {postIds[i]}</h4>
              <p>{query.data?.title}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

const UseQueryDemo = () => {
  const postIds = [1, 2, 6, 8];
  return (
    <div className="container">
      <h3>UseQuery Demo</h3>
      <MultiplePosts postIds={postIds} />
    </div>
  );
};

export default UseQueryDemo;
