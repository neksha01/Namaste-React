import { useState, useEffect } from "react";
import RestaurantCard,{withPromotedLabel} from "./RestaurantCard";
import Shimmer from "./Shimmer";
import { Link } from "react-router-dom";
import useOnlineStatus from "./utils/useOnlineStatus";

const Body = () => {
  const [listOfRestaurants, setListOfRestaurants] = useState([]);
  const[filteredRestaurant,setfilteredRestaurant]=useState([]);

  const [searchText, setSearchText] = useState("");

  const RestaurantCardPromoted=withPromotedLabel(RestaurantCard);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const data = await fetch(
      "https://www.swiggy.com/dapi/restaurants/list/v5?lat=13.0035068&lng=77.5890953&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING"
    );
    const json = await data.json();

    console.log(json.data.cards[4].card.card.gridElements.infoWithStyle.restaurants);

    setListOfRestaurants(json?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants);
    setfilteredRestaurant(json?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants);

  };

  const onlineStatus=useOnlineStatus();
  if(onlineStatus===false)
  return(
  <h1>
    Looks like you are offline.Please check your internet connection
  </h1>
  )


  return  listOfRestaurants.length === 0 ? <Shimmer /> :(
    <div className="body">
      <div className="flex">
        <div className="p-4 m-4 ">
          <input
            type="text"
            className="border border-solid border-black"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
          <button className="px-4 py-2 bg-green-100 m-2 hover:cursor-pointer hover:bg-green-200 rounded"
            onClick={() => {
              const filtered = listOfRestaurants.filter((res) =>
                res.info.name.toLowerCase().includes(searchText.toLowerCase())
              );
              setfilteredRestaurant(filtered);
            }}
          >
            Search
          </button>

           <button
          className="px-4 py-2 bg-green-100 m-2 hover:cursor-pointer hover:bg-green-200 rounded-lg"
          onClick={() => {
            const filtered = listOfRestaurants.filter(
              (res) => res.info.avgRating > 4.3
            );
            setListOfRestaurants(filtered);
          }}
        >
          Top Rated Restaurants
        </button>
        </div>

 

        
      </div>

      <div className="flex flex-wrap">
        {filteredRestaurant.map((restaurant, index) => (
         <Link to={"/restaurant/"+restaurant?.info?.id}  key={restaurant?.info?.id || index}>
        

          {
            restaurant?.info?.promoted ?<RestaurantCardPromoted resData={restaurant}/>: 
            <RestaurantCard resData={restaurant}/>
          }
          </Link> 
        ))}
      </div>
    </div>
  );
};

export default Body;
