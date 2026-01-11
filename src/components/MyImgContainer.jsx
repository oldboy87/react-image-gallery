import MyImage from "./MyImage";

export default function MyImgContainer({ myItems, myId, mySize }) {
  console.log("===MyImageContainer===");
  console.log(myItems);
  console.log(myId);
  console.log(myItems.filter((filter) => filter.id == myId));
  const filterId = myItems.filter((filter) => filter.id == myId);
  const myObject = filterId[0];
  console.log(filterId);
  console.log(myObject);
  const myUrls = myObject.urls;
  const myImg = myUrls[mySize];
  const myAlt = myObject.alt_description;
  console.log(myUrls);
  console.log(myUrls[mySize]);
  return (
    <div>
      <MyImage elemId="main-image" myImg={myImg} myAlt={myAlt} />
    </div>
  );
}
