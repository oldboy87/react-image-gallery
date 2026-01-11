import { useState } from "react";
import { useMemo } from "react";

const getFilteredItems = (query, items) => {
  if (!query) {
    return items;
  }
  return items.filter((string) =>
    string.alt_lowercase.includes(query.toLowerCase())
  );
};

const buildObj = (myItems, myObj) => {
  myItems.forEach((item, index) => {
    console.log(
      "===buildObj forEach: iiterating object from myItems for search functionality, also adding a lowercase version of alt_description === "
    );
    console.log(`index: ${index}`);
    console.log(`item.id: ${item.id}`);
    const lowerCase = item.alt_description.toLowerCase();
    console.log(lowerCase);
    myObj.gallery.items[index] = item;
    myObj.gallery.items[index].alt_lowercase = lowerCase;

    console.log(myObj.gallery.items[index].id);
    console.log(myObj.gallery.items[index].alt_lowercase);
  });
};

const checkFiltered = (items, myId) => {
  let checkContains = 0;
  items.forEach((item, index) => {
    console.log(
      "===checkFiltered forEach: checks filteredItems to see if currently selected image is still present in filtered search results==="
    );
    console.log(`index: ${index}`);
    //May come back to this, couldn't remember how to get a return to work in a Ternary Operator (if you even can. Google, Tom! Google!):
    // item.id == { myId } ? return (item) : (null);
    if (item.id == myId) {
      console.log(`item.id ${item.id} matches myId ${myId}`);
      checkContains = index;
    } else {
      console.log(`item.id ${item.id} does NOT match myId ${myId}`);
    }
  });
  console.log(`setMyIndex to: ${checkContains}`);
  return checkContains;
};

export default function MySearch({ myItems, myId, setMyIndex, setMyFiltered }) {
  const [query, setQuery] = useState("");

  console.log("MySearch:");
  console.log(myItems);
  console.log(myItems[0]);

  const myObj = { gallery: { items: [] } };

  buildObj(myItems, myObj);

  const { gallery } = myObj;

  const { items } = gallery;

  //useMemo here does throw up an error on the initial render but beyond that seems to work fine. Saved by StrictMode, perhaps? If enough time, consider trying useCallback.
  const filteredItems = useMemo(() => getFilteredItems(query, items), [query]);

  console.log("filteredItems:");
  console.log(filteredItems);

  setMyIndex(checkFiltered(filteredItems, myId));

  setMyFiltered(filteredItems);

  return (
    <div>
      {myItems.length > 0 ? (
        <div>
          <label>Search</label>
          <input
            tabindex={0}
            type="text"
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      ) : null}
    </div>
  );
}
