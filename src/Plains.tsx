import { Link } from "react-router-dom";
import { plains } from "./data/plains";
function Plains(){
    return(
        <div>
            <h1>Plains List</h1>
            {plains.map((plain)=>(
             <div key={plain.id}>
                <Link to={`/plains/${plain.id}`}>
                <h2>{plain.plain}</h2>
                </Link>
                <p>{plain.plaincompany}</p> 
                <p>{plain.homeairport}</p>
                <p>{plain.state}</p>
                </div>  
            ))}
        </div>
    )
}
export default Plains