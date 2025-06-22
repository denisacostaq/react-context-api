import logo from './logo.svg';
import './App.css';
import UserInfoContext from './context/user-info-context.js';
import BlogPage from "./components/blog-page.js";

function App() {
  const userInfo = {username: "Admin", isAdmin: true};
  return (
    <UserInfoContext.Provider value={userInfo}>
      <BlogPage></BlogPage>
    </UserInfoContext.Provider>
  );
}

export default App;
