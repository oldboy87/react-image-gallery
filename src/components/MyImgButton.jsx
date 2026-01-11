import MyImage from "./MyImage";

export default function MyImgButton({
  myIndex,
  myId,
  myImg,
  myAlt,
  setMyIndex,
  setMyId,
}) {
  console.log("MyImgButton");
  console.log(myId);
  console.log(myImg);
  console.log(myAlt);
  console.log(setMyId);
  function handleClick() {
    setMyIndex(myIndex);
    setMyId(myId);
  }

  return (
    <button tabindex={0} onClick={handleClick}>
      <MyImage elemId="thumbnail" myImg={myImg} myAlt={myAlt} />
    </button>
  );
}
