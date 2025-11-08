import React, { useContext, useEffect, useState } from "react";
import { DataContext } from "./dataContext";

export default function FetchApiData() {
  let { data, setData } = useContext(DataContext);
  let [loading, setLoading] = useState(false);

  let url = "https://jsonplaceholder.typicode.com/posts";
  async function fetchData() {
    setLoading(true);
    try {
      let data = await fetch(url);
      let response = await data.json();
      setData(response);
    } catch (error) {
      console.error(error, "Error in Fetching Data");
    }
    setLoading(false);
  }

  useEffect(() => {
    fetchData();
  }, [url]);

  return (
    <main className="flex flex-col items-center w-screen h-screen">
      <h1 className="mt-10">📰 Posts from API</h1>
      {loading ? (
        <button
          type="button"
          className="bg-indigo-500 text-white font-medium px-4 py-2 rounded-md flex items-center mt-20"
          disabled
        >
          <svg
            className="mr-3 h-5 w-5 animate-spin text-white"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            ></circle>
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
            ></path>
          </svg>
          Processing…
        </button>
      ) : (
        <section className="grid grid-cols-4 mx-auto">
          {!loading && data && data.length > 0 ? (
            data.map((card) => (
              <div
                key={card.id}
                className="w-[250px] h-[250px] m-10 border border-gray rounded-2xl"
              >
                <p className="text-ellipsis truncate py-2 px-2 ">
                  <span className="text-blue-700 text-xl">Title: </span>
                  {card.title}
                </p>
                <p className=" text-wrap truncate text-ellipsis text-left h-[100px] my-2 px-2">
                  <span className="text-blue-700 text-xl">Body: </span>{" "}
                  {card.body}
                </p>
                <p className="px-2 text-blue-700 text-xl mt-11">Read more...</p>
              </div>
            ))
          ) : (
            <div className="flex text-3xl mt-30 text-center justify-center items-center mx-auto w-screen">
              <p>No Data Available</p>
            </div>
          )}
        </section>
      )}
    </main>
  );
}
