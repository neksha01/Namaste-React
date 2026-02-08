import React from "react";
import { lazy } from "react";
import ReactDOM from "react-dom/client";
import Header from "./src/components/Header";
import Body from "./src/components/Body";
import RestaurantCard from "./src/components/RestaurantCard";
import About from "./src/components/About";
import {RouterProvider,createBrowserRouter,Outlet} from "react-router-dom";
import Contact from "./src/components/Contact";
import Error from "./src/components/Error"
import RestaurantMenu from "./src/components/RestaurantMenu";
//import Grocery from "./src/components/Grocery"


/**
 * Header
 *  -Logo
 *  -Nav Items
 * Body
 *  -Search
 *  -RestaurantContainer
 *    -RestaurantCard
 * Footer
 *  -Copyright
 *  -Links
 *  -Address
 *  -Contact
 */

const Grocery=lazy(()=>import("./src/components/Grocery"));
  
const AppLayout=()=>{
   return(
      <div className="app">
      <Header/>
      <Outlet/>
      </div>
   )
}

const appRouter=createBrowserRouter([
   {
      path:"/",
      element:<AppLayout/>,
      
      children:[
   {
      path:"/",
      element:<Body/>
   },
   {
      path:"/about",
      element:<About/>
   },
   {
      path:"/contact",
      element:<Contact/>
   },
   {
      path:"/restaurant/:resId",
      element:<RestaurantMenu/>
   },
   {
      path:"/grocery",
      element:<Grocery/>
   },
   ],
errorElement:<Error/>,}
])

const root=ReactDOM.createRoot(document.getElementById("root"));

root.render(<RouterProvider router={appRouter}/>);