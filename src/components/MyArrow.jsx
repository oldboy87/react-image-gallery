//TODO: Ran out of time to implement this sadly, trying to work out hwo to implement keyboard arrow pressing:

// const whichKey = (myDir) => {
//   switch (myDir) {
//     case "left-arrow":
//       return 37;
//     case "right-arrow":
//       return 39;
//   }
// };

// const keyDown = (event) => {
//   alert("yo");
//   console.log(event.key);
// };

export default function MyArrow({ myDir, myFiltered, myIndex, myId, setMyId }) {
  console.log("MyArrow:");
  console.log(myFiltered);
  console.log(myFiltered[0]);
  const index = myFiltered.indexOf(myId);
  console.log(index);

  const noHyphen = myDir.replace(/-/g, " ");

  const handleClick = () => {
    console.log("===MyArrow handleClick===");
    switch (myDir) {
      case "left-arrow":
        console.log("left arrow clicked");
        if (myIndex != 0) {
          console.log("setMyId to:" + myFiltered[myIndex - 1].id);
          setMyId(myFiltered[myIndex - 1].id);
        } else {
          if (myFiltered.length > 0) {
            console.log("setMyId to:" + myFiltered[myFiltered.length - 1].id);
            setMyId(myFiltered[myFiltered.length - 1].id);
          } else {
            console.log("no filtered items present, no action taken");
          }
        }
        break;
      case "right-arrow":
        console.log("right arrow clicked");
        if (myIndex != myFiltered.length - 1 && myFiltered.length - 1 != -1) {
          console.log("setMyId to:" + myFiltered[myIndex + 1].id);
          setMyId(myFiltered[myIndex + 1].id);
        } else {
          if (myFiltered.length > 0) {
            console.log("setMyId to:" + myFiltered[0].id);
            setMyId(myFiltered[0].id);
          } else {
            console.log("no filtered items present, no action taken");
          }
        }
        break;
    }
  };

  //TODO: Ran out of time to implement this sadly, trying to work out hwo to implement keyboard arrow pressing:
  // const keyDown = (event) => {
  //   alert("yo");
  //   console.log(event.key);
  // };

  // useEffect(() => {
  //   document.addEventListener("keydown", keyDown);
  //   return () => document.removeEventListener("keydown", keyDown);
  // }, [keyDown]);

  return (
    <div id="MyArrow">
      <button
        tabindex={0}
        className="arrow-button"
        id={myDir}
        onClick={handleClick}
      >
        {noHyphen}
      </button>
    </div>
  );
}
