import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Home } from "./Home";
import { Header } from "../component/Header";
import { Footer } from "../component/Footer.jsx";
import { ShopProduct } from "./shop-product.jsx";
import { ProductDetails } from "./product-details.jsx";
import { WishList } from "./wishlist.jsx";
import { Cart } from "./cart.jsx";
import { SearchProduct } from "./search-product.jsx";
import { Profile } from "./profile.jsx";
import { OrderHistory } from "../component/order-history.jsx";
import { ProfileDetails } from "../component/profile-details.jsx";
import { Login } from "./login.jsx";
import SignUp from "./signUp.jsx";

export function Index() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signUp" element={<SignUp/>}/>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<ShopProduct />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/wishlist" element={<WishList />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/search" element={<SearchProduct />} />
        <Route path="profile" element={<Profile />}>
          <Route index element={<OrderHistory />}></Route>
          <Route path="profileDetails" element={<ProfileDetails />}></Route>
        </Route>
      </Routes>
      <Footer />
    </>
  );
}
