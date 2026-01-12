import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Marketplace from "./pages/Marketplace";
import Messages from "./pages/Messages";
import MyOrders from "./pages/MyOrders";
import ManageListing from "./pages/ManageListing";
import ListingDetails from "./pages/ListingDetails";
import Loading from "./pages/Loading";
import MyListings from "./pages/MyListings";
import { useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
const App = () => {
  const { pathname } = useLocation();
  return (
    <div>
      {!pathname.includes("/admin") && <Navbar />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/marketplace" element={<Marketplace />} />
        <Route path="/messages" element={<Messages />} />
        <Route path="/my-listings" element={<MyListings />} />
        <Route path="/listing/:listingId" element={<ListingDetails />} />
        <Route path="/my-orders" element={<MyOrders />} />
        <Route path="/create-listing" element={<ManageListing />} />
        <Route path="/edit-listing/:listingId" element={<ManageListing />} />
        <Route path="/loading" element={<Loading />} />
      </Routes>
    </div>
  );
};

export default App;
