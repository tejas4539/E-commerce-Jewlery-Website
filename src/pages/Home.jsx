import {
  East,
  Favorite,
  FavoriteBorder,
  ShoppingCart,
  Star,
  Visibility,
  West,
} from "@mui/icons-material";
import { useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/Home.css";
import { useProduct } from "../context/useProducts.jsx";
import { ProductCard } from "../component/productCard.jsx";
import { collections } from "../data.js";

export function Home() {
  const slideRef = useRef(null);
  const { products } = useProduct();
  const navigate = useNavigate();
  const bestSeller = products.filter(
    (product) => product.isBestSeller === true,
  );
  const handleLeftClick = () => {
    console.log(slideRef.current);
    slideRef.current.scrollLeft -= 450;
  };
  const handleRightClick = () => {
    console.log(slideRef.current);
    slideRef.current.scrollLeft += 450;
  };

  return (
    <main className="">
      {/* Hero Section*/}
      <div className="relative w-full h-[700px]">
        <div className="bg-cover bg-no-repeat bg-center opacity-40 h-full bg-[url(https://images.unsplash.com/photo-1765031069580-1ee9543c288f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBqZXdlbHJ5JTIwZGlzcGxheXxlbnwxfHx8fDE3NjUzMzIxNDB8MA&ixlib=rb-4.1.0&q=80&w=1080)]"></div>
        <div className="absolute top-45 left-20 w-[50%]">
          <h1 className="mb-6 font-bold text-6xl font-serif">
            Timeless Elegance, Modern Luxury
          </h1>
          <p className="text-2xl">
            Discover our curated collection of exquisite jewelry, crafted with
            precision and passion since 1995.
          </p>
          <div
            className="flex gap-5 text-xl my-8"
            onClick={() => navigate("/shop")}
          >
            <button className="bg-yellow-300 text-white  py-4 px-7 cursor-pointer hover:bg-yellow-500">
              Shop Now
            </button>
            <button
              onClick={() => navigate("/shop")}
              className="border-2 py-4 px-7 border-yellow-500 text-yellow-500 hover:bg-amber-400 hover:text-white cursor-pointer"
            >
              Explore Collections
            </button>
          </div>
        </div>
      </div>

      {/* Explore collections*/}
      <div className="mt-4 m-4">
        <h3 className="text-4xl font-bold text-center">
          Explore Our Collections
        </h3>
        <p className="text-center text-xl mt-2">
          From elegant necklaces to stunning rings, discover pieces that define
          your style
        </p>

        <div className=" grid lg:grid-cols-3 xl:grid-cols-4 justify-center gap-5 p-4 m-5 md:grid-cols-2 grid-cols-1">
          {collections.map((collection) => {
            return (
              <div
                key={collection.title}
                className="overflow-hidden h-80 relative group"
              >
                <div
                  className="h-full bg-center bg-no-repeat bg-cover w-full group-hover:scale-110 transition-transform duration-500 bg-blend-multiply"
                  style={{ backgroundImage: `url(${collection.image})` }}
                ></div>
                <div className="absolute inset-0 bg-black/30"></div>
                <p className="text-white text-4xl font-bold absolute bottom-18 left-5">
                  {collection.title}
                </p>

                <Link
                  className="text-xl absolute  text-white font-bold bottom-10 left-5"
                  to={collection.link}
                >
                  Shop Now <East />
                </Link>
              </div>
            );
          })}
        </div>
      </div>

      {/* New  Arrivals*/}
      <div className="p-2 mt-2 mx-10">
        <div className="flex justify-between items-center">
          <div>
            <h3 className="text-4xl">New Arrivals</h3>
            <p className="text-xl">
              Discover our latest collection of exquisite jewelry
            </p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleLeftClick}
              className="h-12 w-12 border border-yellow-500 hover:bg-amber-400 hover:text-white"
            >
              <West />
            </button>
            <button
              onClick={handleRightClick}
              className="h-12 w-12 border border-yellow-500 hover:bg-amber-400 hover:text-white"
            >
              <East />
            </button>
          </div>
        </div>

        <div
          className="grid grid-flow-col auto-cols-[350px] gap-8  py-20  mt-4 overflow-x-auto scroll-smooth no-scrollbar snap-x snap-mandatory"
          ref={slideRef}
        >
          {products.length > 0 &&
            products.map((collection) => {
              return (
                <ProductCard collection={collection} key={collection.id} />
              );
            })}
        </div>
      </div>

      {/* Best Seller*/}

      <div className="bg-(--color-beige-light) py-5 px-8 pb-15">
        <h3 className="text-center text-5xl font-serif">Best Sellers</h3>
        <p className="text-center text-2xl mt-2">
          Our most loved pieces, cherished by customers worldwide
        </p>
        <div className="grid xl:grid-cols-4 mt-3 gap-6 lg:grid-cols-3 grid-cols-1 sm:grid-cols-2">
          {bestSeller.slice(0, 4).map((product) => {
            return <ProductCard collection={product} key={product.id} />;
          })}
        </div>
      </div>

      {/*    Joining Exclusive Circle*/}

      <div className="bg-black text-white w-full text-center py-18">
        <h3 className="text-4xl mt-8 font-bold font-mono">
          Join Our Exclusive Circle
        </h3>
        <p className=" mt-2">
          Subscribe to receive updates on new collections, special offers, and
          expert jewelry care tips
        </p>
        <form className="mt-4 flex justify-center items-center gap-3">
          <input
            type="text"
            placeholder="Enter your email address"
            className=" p-4 w-[30%]  bg-gray-800 focus:outline-none "
          />
          <button className="p-4  bg-amber-400 text-white">Subscribe</button>
        </form>
        <p className=" mt-3">
          By subscribing, you agree to our Privacy Policy and consent to receive
          updates.
        </p>
      </div>

      {/*    services*/}
      <div className="flex py-20 mx-5 gap-5 font-semibold justify-around text-3xl md:flex-row flex-col items-center">
        <div>
          <p>Free Shipping</p>
          <p className="text-lg font-light text-center mt-2">
            On orders over $500
          </p>
        </div>
        <div>
          <p>Secure Payment</p>
          <p className="text-lg font-light text-center mt-2">
            100% secure transactions
          </p>
        </div>
        <div>
          <p>Easy Returns</p>
          <p className="text-lg font-light text-center mt-2">
            30-day return policy
          </p>
        </div>
        <div>
          <p>Expert Craftsmanship</p>
          <p className="text-lg font-light text-center mt-2">Since 1995</p>
        </div>
      </div>
    </main>
  );
}
