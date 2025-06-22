import logo from './logo.svg';
import './App.css';
import UserInfoContext from './context/user-info-context.js';

function App() {
  const userInfo = {username: "Admin", isAdmin: true};
  return (
    <UserInfoContext.Provider value={userInfo}>

    </UserInfoContext.Provider>
  );
}

export default App;
