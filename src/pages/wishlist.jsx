import { useProduct } from "../context/useProducts.jsx";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";

export function WishList() {
  const { wishList, setWishList } = useProduct();
  const handelWishListDelete = (id) => {
    setWishList((prev) => prev.filter((items) => items.id !== id));
  };

  return (
    <div className="p-4 mt-2">
      {wishList.length > 0 ? (
        <div>
          <h3 className="text-5xl font-semibold font-serif">My WishList</h3>
          <p className="text-lg mt-2">{wishList.length} items saved</p>

          <div className="grid grid-cols-3 gap-4 mx-15 mt-5">
            {wishList.map((item) => {
              return (
                <div key={item.id} className="border border-gray-300">
                  <div>
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-[400px] w-full"
                    />
                    <div className="p-2">
                      <h3 className="text-3xl font-semibold mt-4 font-serif">
                        {item.name}
                      </h3>
                      <p className="mt-2 text-amber-400 text-xl">
                        Rs.{item.price}
                      </p>
                      <div className="flex items-center justify-around mt-2">
                        <button className=" p-3  w-[80%] bg-amber-300 hover:bg-amber-500 cursor-pointer">
                          {" "}
                          Add to Cart
                        </button>
                        <div
                          className="border p-1 hover:text-red-400 "
                          onClick={() => handelWishListDelete(item.id)}
                        >
                          <DeleteOutlineIcon fontSize="large" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center text-center ">
          <h3 className="font-semibold font-serif  text-4xl">My WishList</h3>

          <div className="h-30 w-30 rounded-full mt-5 flex justify-center items-center bg-(--color-beige-light) text-gray-400 font-bold">
            <FavoriteBorderIcon sx={{ fontSize: 60 }} />
          </div>
          <h4 className="font-semibold font-serif  text-3xl mt-5">
            Your Wishlist is Empty
          </h4>
          <p className="text-lg mt-2 text-wrap">
            Save your favorite items to your wishlist and never lose <br />
            track of them.
          </p>
        </div>
      )}
    </div>
  );
}
