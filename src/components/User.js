import { useState } from "react";

const User=({name,location})=>{
    const[count,setCount]=useState(0);
    const[count2,setCount2]=useState(1);

    return(
        <div className="User-Card">
            <h1>Count:{count}</h1>
            <button onClick={()=>setCount(count+1)}>Count INC</button>
            <h1>Count2:{count2}</h1>
            <button onClick={()=>setCount2(count2+1)}>Count2 INC</button>
            <h1>Name:{name}</h1>
            <h2>Location:{location}</h2>
        </div>
    )
}
export default User;