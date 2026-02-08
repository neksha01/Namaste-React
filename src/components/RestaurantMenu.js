import Shimmer from "./Shimmer";
import { useParams } from "react-router-dom";
import useRestaurantMenu from "./utils/useRestaurantMenu";
import RestaurantCategory from "./RestaurantCategory";
import { useState } from "react";

const RestaurantMenu = () => {

  const { resId } = useParams();

  const resInfo=useRestaurantMenu(resId);

  const[showIndex,setshowIndex]=useState(null);

  if (resInfo === null) return <Shimmer />;

  // find restaurant info card
  const infoCard = resInfo?.cards?.find((c) => c?.card?.card?.info);
  const { name, cuisines, avgRating, costForTwoMessage } =
    infoCard?.card?.card?.info || {};

  // find regular menu cards
  const regularCards =
    resInfo?.cards?.find((c) => c?.groupedCard)?.groupedCard?.cardGroupMap?.REGULAR?.cards || [];

  // find the card that has itemCards
  const menuCard = regularCards.find((c) => c?.card?.card?.itemCards);
  const itemCards = menuCard?.card?.card?.itemCards || [];


const categories=regularCards.filter(c=>c.card?.card?.["@type"]==="type.googleapis.com/swiggy.presentation.food.v2.ItemCategory")
console.log(categories);

  return (
    <div className="text-center">
      <h1 className="font-bold my-6 text-2xl">{name}</h1>
      
     <p className="font-semibold text-lg">
      {cuisines?.join(", ")}-{costForTwoMessage}
     </p>
      {
        categories.map((category,index)=>(
          <RestaurantCategory 
          key={category?.card?.card?.title} 
          data={category?.card?.card}
          showItems={index===showIndex ? true : false}
          setshowIndex={()=>setshowIndex(index)}
          />
        ))
      }

  
      
    </div>
  );
};

export default RestaurantMenu;
