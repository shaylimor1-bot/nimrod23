import { Link } from "react-router-dom";
function NavBar(){
    return(
        <div>
            <Link to="/">Home | </Link>
            <Link to="/plains">Plains | </Link>
            <Link to="*">Not Found</Link>
        </div>
    )
}
export default NavBar