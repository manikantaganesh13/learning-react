import { useState, useEffect } from "react";
import { useParams } from "react-router";
import Shimmer from "./Shimmer";

const RestaurantMenu = () => {
  const [resInfo, setResInfo] = useState(null);

  const { id } = useParams();
  console.log(id);

  const fetchMenu = async () => {
    // try {
      console.log("insode");
      
      const data = await fetch("https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=17.38430&lng=78.45830&restaurantId=37103&catalog_qa=undefined&submitAction=ENTER");
      const json = await data;

      console.log("data type",typeof data);
      console.log("json type",typeof json)

      setResInfo(json?.data);
    // } catch (error) {
    //   console.error("Error fetching data:", error);
    // }
  };

  // const fetchMenu = async () => {
  //   const data = await fetch(
  //     // "https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=17.4506294&lng=78.3923776&restaurantId=278208&catalog_qa=undefined&submitAction=ENTER"
  //     // "https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=17.4506294&lng=78.3923776&restaurantId=833925&catalog_qa=undefined&submitAction=ENTER"
  //     "https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=17.38430&lng=78.45830&restaurantId=37103&catalog_qa=undefined&submitAction=ENTER"
  //   );
  //   console.log("data is ", data);

  //   // const text = data.text();

  //   // console.log("text is", text);
  //   const json = await data.json();
  //   console.log("json data is", json);
  //   // setResInfo(json);
  // };

  useEffect(() => {
    fetchMenu();
  }, []);

  console.log("value of state variabel",resInfo);
  
   const {name,avgRating,cuisines,costForTwo} = resInfo?.data?.cards[2]?.card?.card?.info;
  //  data.cards[2].card.card.info
  return resInfo === null ? (
    <Shimmer />
  ) : (
    <div className="menu">
      <h1>{name}</h1>
      <h1>{avgRating}</h1>
      <h2>Cuisines- {cuisines.join(", ")}</h2>
      <h2>Cost for two- {costForTwo}</h2>
      <h2>Menu</h2>
      <ul>
        <li>Biryani</li>
        <li>Burgers</li>
        <li>Soft Drink</li>
      </ul>
    </div>
  );
};

export default RestaurantMenu;
