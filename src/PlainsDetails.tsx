import { Link, useParams } from "react-router-dom";
import { plains } from "./data/plains";
function PlainDetails(){
    const {id}=useParams()
    const plain=plains.find((p)=>p.id===String(id))
    if(!plain){
        return(
            <div>
                <h1>Plain not found</h1>
                <Link to="/plains">Back to Plains</Link>
            </div>
        )
    }
    return(
        <div>
            <h1>{plain.plain}</h1>
            <h3>{plain.plaincompany}</h3>
            <h4>{plain.homeairport}</h4>
            <h5>{plain.state}</h5>
            <Link to="/plains">Back to Plains</Link>
        </div>
    )
}
export default PlainDetails