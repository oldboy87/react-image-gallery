import MyImgButton from "./MyImgButton";

export default function ThumbnailBar({ myItems, setMyIndex, setMyId }) {
  console.log("ThumbnailBar");
  console.log(myItems);
  return (
    <div id="thumbnail-bar">
      {myItems.map((item, index) => (
        <MyImgButton
          key={item.id}
          myIndex={index}
          myId={item.id}
          myImg={item.urls.thumb}
          myAlt={item.alt_description}
          setMyIndex={setMyIndex}
          setMyId={setMyId}
        />
      ))}
    </div>
  );
}
