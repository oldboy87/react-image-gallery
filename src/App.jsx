import { useState } from "react";
import "./App.css";
import ThumbnailBar from "./components/ThumbnailBar";
import MyImgContainer from "./components/MyImgContainer";
import MyArrow from "./components/MyArrow";
import MyFetch from "./components/MyFetch";
import { dummyArray } from "./dummy";
import MySearch from "./components/MySearch";

export default function App() {
  console.log("App:");
  console.log(typeof dummyArray);
  // const [myItems, setMyItems] = useState(dummyArray);
  // const [myFiltered, setMyFiltered] = useState([]);
  // const [myId, setMyId] = useState("2sqVj_YcHNo");
  const [myIndex, setMyIndex] = useState(0);
  const [myItems, setMyItems] = useState([]);
  const [myFiltered, setMyFiltered] = useState([]);
  const [myId, setMyId] = useState("");
  console.log(myItems);

  return (
    <>
      <MyFetch setMyItems={setMyItems} setMyId={setMyId} />
      {myItems.length > 0 ? (
        <MySearch
          myItems={myItems}
          myId={myId}
          setMyIndex={setMyIndex}
          setMyFiltered={setMyFiltered}
        />
      ) : null}
      {/* {myItems.length > 0 ? (
        <div>
          <p>Total items length: {myItems.length}</p>
          <p>Filtered items length: {myFiltered.length}</p>
          <p>myId: {myId}</p>
          <p>myIndex: {myIndex}</p>
        </div>
      ) : null} */}
      {/* <p>myId: {myId}</p> */}
      {myItems.length > 0 ? (
        <MyArrow
          myDir="left-arrow"
          myFiltered={myFiltered}
          myIndex={myIndex}
          myId={myId}
          setMyId={setMyId}
        />
      ) : null}
      <div id="thumbnail-bar">
        {myItems.length > 0 ? (
          <ThumbnailBar
            myItems={myFiltered}
            setMyIndex={setMyIndex}
            setMyId={setMyId}
          />
        ) : null}
      </div>
      {myItems.length > 0 ? (
        <MyArrow
          myDir="right-arrow"
          myFiltered={myFiltered}
          myIndex={myIndex}
          myId={myId}
          setMyId={setMyId}
        />
      ) : null}
      <div id="image-container">
        {myItems.length > 0 ? (
          <MyImgContainer myItems={myItems} myId={myId} mySize="regular" />
        ) : null}
      </div>
    </>
  );
}
