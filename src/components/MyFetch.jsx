import { useEffect } from "react";

export default function MyFetch({ setMyItems, setMyId }) {
  useEffect(() => {
    async function fetchData() {
      console.log("MyFetch:");
      const response = await fetch(`${import.meta.env.VITE_API_URL}`);
      const data = await response.json();
      setMyItems(data);
      setMyId(data[0].id);
      console.log(data);
      console.log(data[0].id);
    }
    fetchData();
  }, []);

  return <> </>;
}
