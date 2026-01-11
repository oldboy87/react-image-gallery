export default function MyImage({ elemId, myImg, myAlt }) {
  console.log("MyImage");
  console.log(myImg);
  console.log(myAlt);
  return <img id={elemId} src={myImg} alt={myAlt} />;
}
