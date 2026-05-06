import {FavoriteBorder, ShoppingCart, Star, Visibility} from "@mui/icons-material";
import {useNavigate} from "react-router-dom";
import {useProduct} from "../context/useProducts.jsx";

export function ProductCard(props) {
    const { setWishList,cart,setCart} = useProduct();
    const navigate=useNavigate();
    const {collection} = props;
    const handleQuickView=(id)=>{
        navigate(`/product/${id}`);
    }
    function addToCart(){
        setCart(prev => {
            const exist=cart.find(item=>item.id===collection.id);
            if(exist){
                return prev;
            }
                return [...prev,{...collection,cartQuantity:1}]
        });
    }
    function  handleFavoriteClick(collection){

       setWishList(prev=>{
           if(prev.some(item=>item.id===collection.id)){

               return prev;
           }
           return [...prev,collection];
       })
    }
  return <div
      className="overflow-hidden h-[460px] border border-yellow-100 relative group scroll-snap-start bg-white rounded-xl"
      key={collection.id}
  >
      <div
          className="h-[350px]  bg-center bg-no-repeat bg-cover w-full group-hover:scale-110 transition-transform duration-500 bg-blend-multiply"
          style={{ backgroundImage: `url(${collection.image})` }}
      ></div>

      <div className="absolute top-2 flex justify-between w-full p-2">
          <div>
              {collection.isNew && <p className="bg-amber-400 text-white w-30 my-1 p-1">New</p>}
              {collection.isBestSeller && <p className="bg-black text-white my-1 w-30 p-1">Best Seller</p>}
          </div>
          <div className="bg-white rounded-[50%] h-15 w-15 text-center cursor-pointer" onClick={()=>handleFavoriteClick(collection)}>
              <FavoriteBorder sx={{fontSize:30}} className="my-4" />
          </div>
      </div>

      <div
          className=" absolute bottom-21 w-full bg-white flex justify-around p-2
                     opacity-0 translate-y-full
                     group-hover:opacity-100 group-hover:translate-y-0
                     transition-all duration-500"
      >
          <button className="border w-[40%]  cursor-pointer hover:text-amber-400" onClick={() => handleQuickView(collection.id)}>
              <Visibility /> Quick View
          </button>
          <button className="p-2 border w-[40%] bg-amber-400 text-white cursor-pointer hover:bg-amber-500" onClick={addToCart}>
              <ShoppingCart /> Add to Cart
          </button>
      </div>
      <div className="absolute bg-whie w-full mt-4 p-2 px-4">
          <p className="text-xl">{collection.name }</p>
          <div className="flex gap-4 text-2xl items-center">
              <p className="mt-2 text-xl">{collection.rating}<Star sx={{color:"yellow"}} /></p>
              <p className="text-amber-400">Rs:{collection.price}</p>
              {collection.originalPrice &&  <p className="text-gray-500 line-through">Rs:{collection.originalPrice}</p>}

          </div>
      </div>

  </div>

}