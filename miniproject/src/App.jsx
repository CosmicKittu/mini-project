import Header from "./Components/Header";
import { BrowserRouter, Routes, Route, Link, Outlet } from "react-router-dom";
import News from "./Components/News";
import Portfolio from "./Components/Portfolio";
import Setting from "./Components/Setting";
import About from "./page/about";
import Login from "./page/login";
import Pagenotfound from "./page/pagenotfound";
import Home from "./page/home";
import Dashboard from "./page/dashboard";
import Register from './Components/Register'
import Financial from "./Components/Financial";


const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Header />

        <Routes>
          {/* Public Pages */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/about" element={<About />} />
          <Route path="/register" element={<Register />} />

          {/* Dashboard Layout + Nested Pages */}
          <Route path="/dash" element={<Dashboard />}>
            <Route index element={<h2>Welcome to Dashboard</h2>} />
            <Route path="portfolio" element={<Portfolio />} />
            <Route path="setting" element={<Setting />} />
            <Route path="news" element={<News />} />
            <Route path="financial" element={<Financial />} />
          </Route>

          {/* 404 */}
          <Route path="*" element={<Pagenotfound />} />
        </Routes>
      </BrowserRouter>


    </div>
  );
};

export default App;