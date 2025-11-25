import { useEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const [data, setdata] = useState("");

  const getdata = async () => {
    const res = await fetch("https://backend-ovoj.onrender.com/api/message");
    const data = await res.json();
    setdata(data.message);
  };

  useEffect(() => {
    getdata();
  }, []);

  console.log(data);

  return (
    <>
      <div className="bg-black min-h-screen w-screen text-white">
        <h1 className=" text-3xl text-center">
          wellcome to chai or code frontend
        </h1>
        <p className=" text-2xl text-center">{data}</p>
      </div>
    </>
  );
}

export default App;
