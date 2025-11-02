import { useEffect, useState } from "react";
import "./App.css";
import axios from "axios";

function App() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    axios
      .get("https://jsonplaceholder.typicode.com/users", {
        signal: controller.signal, // modern axios supports AbortController
        timeout: 10, // 5s timeout (rejects if exceeded)
      })
      .then((res) => setData(res.data))
      .catch((err) => {
        // axios sets code 'ERR_CANCELED' when aborted
        if (err.code === "ERR_CANCELED") {
          console.log("Axios request canceled");
        } else if (err.code === "ECONNABORTED") {
          console.error("Timeout: request took too long");
        } else {
          setError(err);
        }
      });

    return () => {
      console.log("abort")
      controller.abort();
    };
  }, []);
  return (
    <>
      <h1>Hello</h1>
      {data ? <pre>{JSON.stringify(data, null, 2)}</pre> : <p>Loading...</p>}
    </>
  );
}

export default App;
