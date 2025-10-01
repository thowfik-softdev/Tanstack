import { useInfiniteQuery } from "@tanstack/react-query";
import axios from "axios";
import React, { useEffect } from "react";
import { useInView } from "react-intersection-observer";

const fetchItems = ({ pageParam }) => {
  return axios.get(`http://localhost:3001/items?_limit=10&_page=${pageParam}`);
};

const InfiniteQueriesScroll = () => {
  const { data, isLoading, error, isError, fetchNextPage, isFetching } =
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

  const { ref, inView } = useInView();
  useEffect(() => {
    if (inView) {
      fetchNextPage();
    }
  }, [inView, fetchNextPage]);

  if (isLoading) {
    return <div>Page is Loading...</div>;
  }
  if (isError) {
    return <div>Error has occured... {error.message} </div>;
  }
  console.log("data", data);

  return (
    <div className="container">
      <h3>InfiniteQueriesScroll</h3>

      <div className="items">
        {data?.pages?.map((page) =>
          page.data.map((item) => (
            <div key={item.id} className="item">
              {item.name}
            </div>
          ))
        )}
      </div>

      <div ref={ref}>{isFetching ? "Loading more..." : "No more items"}</div>
    </div>
  );
};

export default InfiniteQueriesScroll;
