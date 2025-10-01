import { useInfiniteQuery } from "@tanstack/react-query";
import axios from "axios";
import React from "react";

const fetchItems = ({ pageParam }) => {
  return axios.get(`http://localhost:3001/items?_limit=10&_page=${pageParam}`);
};

const InfiniteQueries = () => {
  const { data, isLoading, error, isError, fetchNextPage, hasNextPage } =
    useInfiniteQuery({
      queryKey: ["items"],
      queryFn: fetchItems,
      initialPageParam: 1,
      getNextPageParam: (lastpage, allpages) => {
        if (allpages.length < 10) {
          return allpages.length + 1;
        } else {
          return undefined;
        }
      },
    });

  if (isLoading) {
    return <div>Page is Loading...</div>;
  }
  if (isError) {
    return <div>Error has occured... {error.message} </div>;
  }
  console.log("data", data);

  return (
    <div className="container">
      <h3>InfiniteQueries</h3>

      <div className="items">
        {data?.pages?.map((page) =>
          page.data.map((item) => (
            <div key={item.id} className="item">
              {item.name}
            </div>
          ))
        )}
      </div>

      <button
        className="btn-pagination"
        disabled={!hasNextPage}
        onClick={fetchNextPage}
      >
        Load More...
      </button>
    </div>
  );
};

export default InfiniteQueries;
