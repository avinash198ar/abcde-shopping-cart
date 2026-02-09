import { useState } from "react";
import Login from "./Login";
import Items from "./Items";

export default function App() {
  const [loggedIn, setLoggedIn] = useState(!!localStorage.getItem("token"));

  return loggedIn ? <Items /> : <Login setLoggedIn={setLoggedIn} />;
}
