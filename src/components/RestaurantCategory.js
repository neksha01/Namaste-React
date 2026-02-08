import { useState } from "react";
import ItemList from "./ItemList";

const RestaurantCategory=({data ,showItems,setshowIndex})=>{
   
//    const[showItems,setShowItems]=useState(false);
    const handleClick=()=>{
        setshowIndex();
//    setShowItems(!showItems);
    
   }
    
    return(
        // header
        <div className="w-6/12 mx-auto my-4 bg-gray-100 shadow-xl p-4 ">
            <div className="flex justify-between font-semibold text-lg hover:cursor-pointer" onClick={handleClick}>
            <span>{data.title} ({data.itemCards.length})</span>
            <span>⬇</span> 
            </div>
            {
                showItems && <ItemList items={data.itemCards}/>
            }
           
        </div>
        // accordian body
    )
}

export default RestaurantCategory