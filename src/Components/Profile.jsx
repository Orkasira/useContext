import { useContext } from "react";
import { UserContext } from "../Context/UserContext.jsx";

function Profile() {
  const { user } = useContext(UserContext);
  return <h1>{user}</h1>;
}

export default Profile;
