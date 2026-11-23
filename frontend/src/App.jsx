
import { useEffect, useState } from "react";
import Home from "./pages/Home";
import { getCurrentUser } from "./apiConfig/getCurrentUser";
import { useDispatch, useSelector } from "react-redux";
import { setUserData } from "./redux/userSlice";
import LandingPage from "./pages/LandingPage";

function App() {
  const dispatch = useDispatch();

  const [showHome, setShowHome] = useState(false);

  useEffect(() => {
    const getuser = async () => {
      const data = await getCurrentUser();
      dispatch(setUserData(data));
    };

    getuser();
  }, [dispatch]);

  const { userData } = useSelector((state) => state.user);

  return (
    <>
      {!userData && !showHome ? (
        <LandingPage onEnter={() => setShowHome(true)} />
      ) : (
        <Home />
      )}
    </>
  );
}

export default App;
