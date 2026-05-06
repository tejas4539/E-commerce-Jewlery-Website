import {useProduct} from "../context/useProducts.jsx";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import {useMemo} from "react";
import EastIcon from '@mui/icons-material/East';
import WestIcon from '@mui/icons-material/West';
import WorkOutlineIcon from '@mui/icons-material/WorkOutline';
import {useNavigate} from "react-router-dom";

export function Cart(){
    const {cart,setCart}=useProduct();
    const navigate=useNavigate();
    function handleIncreaseCartCount(id){
        setCart(prev=> {
            return prev.map(item=>item.id===id ? {...item,cartQuantity:item.cartQuantity+1}:item);
        })
    }
    function handleDecreaseCartCount(id){
        setCart(prev=> {
            const item=prev.find(item=>item.id===id);
            if(!item || item.cartQuantity===1){
                return prev;
            }else{
                return prev.map(item=>item.id===id ? {...item,cartQuantity:item.cartQuantity-1}:item);
            }
        })
    }
    const Total_Price=useMemo(()=>{
        return cart.reduce((sum,item)=>sum+=(item.cartQuantity*item.price),0);
    },[cart])
    function removeFromCart(id){
        setCart(prev=> prev.filter(item=>item.id!==id));
    }
    return <div  className="p-4 mt-2">
        {cart.length>0 ?<div>

            <h3 className="text-4xl font-semibold font-serif">Shopping Cart</h3>

            <div className="grid grid-cols-12 gap-2 p-4 mx-4 mt-4">
                <div className="col-span-8 flex  gap-5 flex-col">
                    {
                        cart.map((item)=>{
                            return <div className="flex gap-5 h-[200px] border border-gray-200 items-center p-3" key={item.id}>
                             <img src={item.image} alt={item.name} className="h-[90%]  w-[50%] object-cover "/>
                             <div className="w-full ">
                                 <div className="flex justify-between items-center">
                                     <h5 className="text-2xl font-serif font-semibold">{item.name}</h5>
                                     <p className="text-xl text-amber-400 mx-4">Rs.{item.cartQuantity* item.price}</p>
                                 </div>
                                 <p>{item.specifications?.material}</p>

                                 <p className="text-xl text-amber-400 mt-1">Rs.{item.price}</p>
                                 <div className="mt-2 flex justify-between items-center">
                                     <div className="flex gap-5 border w-max text-center items-center">
                                         <p className="w-10 p-3 hover:bg-amber-100 cursor-pointer" onClick={()=>handleDecreaseCartCount(item.id)}>-</p>
                                         <p className="w-12">{item.cartQuantity}</p>
                                         <p className="w-10 hover:bg-amber-100 p-3 cursor-pointer" onClick={()=>handleIncreaseCartCount(item.id)}>+</p>
                                     </div>
                                     <div className="hover:text-red-400 p-3 cursor-pointer" onClick={()=>removeFromCart(item.id)}>
                                         <DeleteOutlineIcon className="mx-2"/>Remove
                                     </div>
                                 </div>

                             </div>
                            </div>
                        })

                    }
                    <p className="underline mt-2 text-xl cursor-pointer hover:text-amber-400"><WestIcon className="mx-2"/>Continue Shopping </p>
                </div>

                <div className="col-span-4 p-4  mx-3 text-lg  border bg-(--color-beige-light)">
                    <h3 className="text-3xl font-semibold font-serif mt-2">Order Summary</h3>
                     <div className="flex justify-between items-center text-lg mt-2">
                         <p>Subtotal ({cart.length} items)</p>
                         <p>Rs. {Total_Price}</p>
                     </div>
                    <div className="flex justify-between items-center  mt-2">
                         <p>Shipping</p>
                         <p>Free</p>
                     </div>
                    <p className="text-green-400 mt-2 text-md">You qualify for free shipping!</p>
                    <hr className="border-gray-400 mt-4" />

                    <div className="flex justify-between items-center text-lg mt-4">
                        <p>Total</p>
                        <p className="text-amber-400">Rs. {Total_Price}</p>
                    </div>

                    <button className="p-3 ml-1 mr-1 bg-amber-400 w-full mt-4 text-white">Proceed to Checkout <EastIcon/></button>
                    <button className="p-3 ml-1 mr-1 border border-amber-400 w-full mt-4 text-amber-400">Continue Shopping<EastIcon/></button>

                    <hr className="border-gray-400 mt-4" />

                    <div className="mt-6 flex flex-col gap-5 p-4">
                        <p>✓ Secure payment processing</p>
                        <p>✓ 30-day return policy</p>
                        <p>✓ Complimentary gift wrapping</p>
                    </div>
                </div>

            </div>
        </div>
            :<div className="flex flex-col justify-between items-center py-4">
                <h3 className="text-4xl font-semibold font-serif text-center">Shopping Cart</h3>
                <div className="h-30 w-30 rounded-full mt-8 border items-center flex justify-center bg-(--color-beige-light)">
                    <WorkOutlineIcon sx={{fontSize:40}}/>
                </div>
                <h4 className="text-4xl font-semibold mt-5 font-serif">Your Cart is Empty</h4>
                <p className="flex mt-4 text-xl">Looks like you haven't added any items to your cart yet.</p>

                <button onClick={()=>navigate('/shop')} className="bg-amber-300 hover:bg-amber-500 text-white p-4 mt-5 w-70 cursor-pointer font-bold">Start Shopping</button>
            </div>
        }

    </div>
}