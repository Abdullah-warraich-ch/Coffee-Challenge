import { useEffect, useState } from "react";
import "./App.css";
import Card from "./component/Card";

function App() {
  const [data, setData] = useState([]);
  const [filteredData, setfilteredData] = useState([]);
  const [active, setActive] = useState("all");

  useEffect(() => {
    async function getData() {
      const response = await fetch(
        "https://raw.githubusercontent.com/devchallenges-io/curriculum/refs/heads/main/4-frontend-libaries/challenges/group_1/data/simple-coffee-listing-data.json",
      );
      if (!response.ok) {
        throw new Error("Status: ", response.status);
      }
      const result = await response.json();
      console.log(result);
      setData(result);
      setfilteredData(result);
    }
    getData();
  }, []);

  function available() {
    let available = data.filter((data) => data.available === true);
    setfilteredData(available);
    setActive("available");
  }
  function all() {
    setfilteredData(data);
    setActive("all");
  }
  return (
    <div className="relative flex flex-col justify-center">
      <div className="">
        <img src="bg-cafe.jpg" alt="" className="w-full h-full bg-red-200" />
      </div>
      <div className="bg-[#1B1D1F] left-1/2 -translate-x-1/2  p-10 rounded-2xl lg:w-[80%] w-[90%] gap-5  m-auto flex flex-col absolute top-40 justify-center items-center">
        <div className="flex flex-col justify-center items-center gap-6">
          <h1 className="text-[32px] text-white">Our Collection</h1>
          <p className="text-[#6F757C] max-w-1/2 ">
            Introducing our Coffee Collection, a selection of unique coffees
            from different roast types and origins, expertly roasted in small
            batches and shipped fresh weekly.
          </p>
          <div className="flex gap-10">
            <button
              className={
                active == "all"
                  ? "bg-white text-black p-2 rounded"
                  : "text-white"
              }
              onClick={all}
            >
              All Products
            </button>
            <button
              onClick={available}
              className={
                active == "available"
                  ? "bg-white text-black p-2 rounded"
                  : "text-white"
              }
            >
              Available Products
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {filteredData?.map((data) => (
            <Card data={data} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
