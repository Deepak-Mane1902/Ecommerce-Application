import {  Route, Routes } from "react-router-dom";
import Home from './pages/Home.js'
import About from './pages/About.js'
import Contact from './pages/Contact.js'
import Policy from './pages/Policy.js'
import PageNotFound from './pages/PageNotFound.js'
import Cart from "./pages/Cart.js";
import Login from "./pages/Login.js";
import Register from "./pages/Register.js";
import Products from "./pages/Products.js";
import Checkout from "./pages/Checkout.js";
import TopLoader from "./components/layout/TopLoader.js";
import Profile from "./pages/Profile.js";
import EditProfile from "./pages/EditProfile.js";

function App() {
  return (
    <>
    <TopLoader/>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/about" element={<About/>}/>
      <Route path="/contact" element={<Contact/>}/>
      <Route path="/policy" element={<Policy/>}/>
      <Route path="/cart" element={<Cart/>}/>
      <Route path="/register" element={<Register/>}/>
      <Route path="/login" element={<Login/>}/>
      <Route path="/products" element={<Products/>}/>
      <Route path="/checkout" element={<Checkout/>}/>
      <Route path="/profile" element={<Profile/>}/>
      <Route path="/edit-profile" element={<EditProfile/>}/>
      <Route path="/*" element={<PageNotFound/>}/>
    </Routes>
    </>
  );
}

export default App;
