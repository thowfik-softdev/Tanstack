import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import React, { useState } from "react";

const API_URL = "http://localhost:3001/posts";

// Fetch All Posts
const fetchPosts = async () => {
  const { data } = await axios(API_URL);
  return data;
};

// Add New Post
const createPost = async (newPost) => {
  const { data } = await axios.post(API_URL, newPost);
  return data;
};

// Delete Post
const deletePost = async (id) => {
  await axios.delete(`${API_URL}/${id}`);
};

// Update Post
const updatePost = async (updatedData) => {
  await axios.put(`${API_URL}/${updatedData.id}`, updatedData);
  return updatedData;
};

const Home = () => {
  const queryClient = useQueryClient();
  const [newPostTitle, setNewPostTitle] = useState("");
  const [newPostBody, setNewPostBody] = useState("");
  const [editPost, setEditPost] = useState(null);

  const {
    data: posts,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryFn: fetchPosts,
    queryKey: ["posts"],
  });

  // Create Post Mutation
  const createMutation = useMutation({
    mutationFn: createPost,
    onSuccess: (newData) => {
      queryClient.invalidateQueries({});
      setNewPostTitle("");
      setNewPostBody("");
    },
  });

  // Delete Post Mutation
  const deleteMutation = useMutation({
    mutationFn: deletePost,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    },
  });

  // Update Post Mutation
  const updateMutation = useMutation({
    mutationFn: updatePost,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
      setEditPost(null);
    },
  });

  const handleCreate = () => {
    createMutation.mutate({ title: newPostTitle, body: newPostBody });
  };

  const handleDelete = (id) => {
    if (confirm("Are you sure to Delete?")) {
      deleteMutation.mutate(id);
    }
  };

  const handleUpdate = (id) => {
    updateMutation.mutate(editPost);
  };

  if (isLoading) return <div>Page is Loading...</div>;
  if (isError) return <div>Error has occured... {error.message} </div>;

  return (
    <div className="container">
      <h1>Create Read Update Delete</h1>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleCreate();
        }}
      >
        <input
          type="text"
          placeholder="Post Title"
          value={newPostTitle}
          onChange={(e) => setNewPostTitle(e.target.value)}
        />
        <input
          type="text"
          placeholder="Post Body"
          value={newPostBody}
          onChange={(e) => setNewPostBody(e.target.value)}
        />
        <button type="submit" className="btn-pagination">
          {" "}
          Submit
        </button>
      </form>

      <div className="post-list">
        {posts.map((post) => (
          <div key={post.id} className="post-item">
            {editPost?.id === post?.id ? (
              <div className="edit-form">
                {" "}
                <input
                  type="text"
                  placeholder="Post Title"
                  value={editPost.title}
                  onChange={(e) =>
                    setEditPost({ ...editPost, title: e.target.value })
                  }
                />
                <input
                  type="text"
                  placeholder="Post Body"
                  value={editPost.body}
                  onChange={(e) =>
                    setEditPost({ ...editPost, body: e.target.value })
                  }
                />{" "}
                <button className="btn-pagination" onClick={handleUpdate}>
                  {" "}
                  Save
                </button>{" "}
                <button
                  className="btn-pagination"
                  onClick={() => setEditPost(null)}
                >
                  {" "}
                  Cancel
                </button>
              </div>
            ) : (
              <div>
                <h2>{post.title}</h2>
                <p>{post.body}</p>
                <div className="actions">
                  <button
                    className="btn-pagination"
                    onClick={() => setEditPost(post)}
                  >
                    Edit
                  </button>
                  <button
                    className="delete btn-pagination"
                    onClick={() => handleDelete(post.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
