import { Route,Routes } from "react-router-dom";
import Home from "./Home"
import  PlainDetails  from "./PlainsDetails";
import  Plains  from "./Plains";
import NotFound from "./NotFound"
import NavBar from "./NavBar"
function App(){
  return(
    <>
    <NavBar/>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/plains" element={<Plains/>}/>
      <Route path="/plains/:id" element={<PlainDetails/>}/>
      <Route path="*" element={<NotFound/>}/>
    </Routes>
    </>
  )
}
export default App