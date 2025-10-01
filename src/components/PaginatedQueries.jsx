import { keepPreviousData, useQuery } from "@tanstack/react-query";
import axios from "axios";
import React, { useState } from "react";

const fetchItems = (page) => {
  return axios.get(`http://localhost:3001/items?_limit=10&_page=${page}`);
};

const PaginatedQueries = () => {
  const [page, setPage] = useState(1);
  const { data, isLoading, error, isError } = useQuery({
    queryKey: ["items", page],
    queryFn: () => fetchItems(page),
    placeholderData: keepPreviousData,
  });

  if (isLoading) {
    return <div>Page is Loading...</div>;
  }
  if (isError) {
    return <div>Error has occured... {error.message} </div>;
  }

  return (
    <div className="container">
      <h3>Pagination Example</h3>
      <div className="items">
        {data?.data.map((item) => (
          <div key={item.id} className="item">
            {item.id} - {item.name}
          </div>
        ))}
      </div>{" "}
      <button
        className="btn-pagination"
        onClick={() => setPage((prev) => prev - 1)}
        disabled={page == 0 ? true : false}
      >
        Previous
      </button>
      {Array.from({ length: 10 }, (_, i) => i + 1).map((pageNumber) => (
        <button
          key={pageNumber}
          onClick={() => setPage(pageNumber)}
          className="btn-pagination"
          style={{
            fontWeight: page == pageNumber ? "bold" : "normal",
            backgroundColor: page == pageNumber ? "#e0e0e0" : "",
          }}
          disabled={page == pageNumber ? true : false}
        >
          {pageNumber}
        </button>
      ))}
      <button
        className="btn-pagination"
        onClick={() => setPage((prev) => prev + 1)}
        disabled={page == 10 ? true : false}
      >
        Next
      </button>
    </div>
  );
};

export default PaginatedQueries;
