import User from "./User";
import UserClass from "./UserClass";

const About=()=>{
    return(
        <div>
            <h1>About</h1>
            <h2>This is namaste react web series</h2>
            <UserClass name={"Neksha"} location={"Haryana"}/>
            {/* <User name={"Neksha"} location={"Haryana"}/> */}
        </div>
    )
}
export default About;