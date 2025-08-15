import SignIn from "./pages/signIn/SignIn";
import { useContext } from "react";
import { UserContext } from "./context/ContextProvider";
import Dashboard from "./pages/dashboard/Dashboard";

import "./App.css";

function App() {
  const { user } = useContext(UserContext);

  return !user ? <SignIn /> : <Dashboard user={user} />;
}

export default App;
