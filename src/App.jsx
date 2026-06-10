import UserProvider from "./Context/UserContext.jsx";
import Profile from "./Components/Profile.jsx";

function App() {
  return (
    <>
      <UserProvider>
        <Profile />
      </UserProvider>
    </>
  );
}

export default App;
