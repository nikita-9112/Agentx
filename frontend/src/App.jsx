
import { useEffect } from "react"
import Home from "./pages/Home"
import { getCurrentUser } from "./apiConfig/getCurrentUser"
import { useDispatch } from "react-redux";
import { setUserData } from "./redux/userSlice";

function App() {

  const dispatch = useDispatch();
  useEffect(() =>{
    const getuser = async () =>{
      const data = await getCurrentUser();
      dispatch(setUserData(data));
    }
    getuser();
  },[]);

  return (
    <>
    
      <Home/>
      
    </>
  )
}

export default App
