import {useCallback, useEffect, useMemo, useState} from "react";
import axios from "axios";
import Star from '@mui/icons-material/Star';
import StarBorderIcon from '@mui/icons-material/StarBorder';
import StarHalfIcon from '@mui/icons-material/StarHalf';
import {useParams} from "react-router-dom";
import CheckIcon from '@mui/icons-material/Check';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import {ProductDetailsSpecification} from "../component/product-details-specification.jsx";
import {ProductLike} from "../component/product-like.jsx";
import {useProduct} from "../context/useProducts.jsx";

export function ProductDetails() {
    const {id} = useParams();
    const [product, setProduct] = useState({});
    const [quantity, setQuantity] = useState(1);
    const {cart,setCart,setWishList,wishList} = useProduct();

    function addToCart() {
        setCart(prev => {
            const exist = cart.find(item => item.id === product.id);
            if (exist) {
                return prev;
            }
            return [...prev, {...product, cartQuantity: 1}]
        });
    }

    function  handleFavoriteClick(){

        setWishList(prev=>{
            if(prev.some(item=>item.id===product.id)){

                return prev.filter(item=>item.id!==product.id);
            }
            return [...prev,product];
        })
    }
    let fetchProduct = useCallback(() => {
        axios.get("http://localhost:3000/products/" + id).then((response) => {
            setProduct(response.data);
        })
    }, [id])

    useEffect(() => {
        fetchProduct();
    }, [fetchProduct]);

    const handleRatings = useMemo(() => {
        const stars = [];
        const rating = product.rating;
        const fullStars = Math.floor(rating);
        const hasHalfStar = !Number.isInteger(rating);
        const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
        // Full stars
        for (let i = 0; i < fullStars; i++) {
            stars.push(<Star key={`full-${i}`} fontSize="large"/>);
        }
        // Half star
        if (hasHalfStar) {
            stars.push(<StarHalfIcon key="half" fontSize="large"/>);
        }
        // Empty stars
        for (let i = 0; i < emptyStars; i++) {
            stars.push(<StarBorderIcon key={`empty-${i}`} fontSize="large"/>);
        }
        return stars;
    }, [product.rating]);
    const addQuantity = () => {
        setQuantity(prev => prev + 1);
    }
    const removeQuantity = () => {
        if (quantity > 1) {
            setQuantity(prev => prev - 1);
        }
    }
    return <div>
        <div className="container mx-auto px-6">
            {/* Image and Product info*/}
            <div className="grid grid-cols-10 gap-10 p-4 mx-10 text-xl">
                <div className="col-span-5 h-[600px]">
                    <img src={product.image} alt="product" className="h-full w-full object-cover"/>
                </div>
                <div className="col-span-5 flex flex-col gap-4">
                    <div className="flex gap-4">
                        {product.isNew && <p className="bg-amber-400 text-white w-30 my-1 p-1">New</p>}
                        {product.isBestSeller && <p className="bg-black text-white my-1 w-30 p-1">Best Seller</p>}
                    </div>
                    <h3 className="text-5xl font-semibold  font-serif">{product.name}</h3>
                    <h5 className="text-amber-400">{handleRatings}</h5>
                    <div className="flex gap-4">
                        <p className="text-3xl  text-amber-400 ">Rs.{product.price}</p>
                        {product.originalPrice &&
                            <p className="text-3xl text-gray-300 line-through">Rs.{product.originalPrice}</p>}
                    </div>

                    <p className="text-xl text-wrap mt-2">{product.description}</p>

                    <p className="mt-2">Material : <span
                        className="border p-1 px-2 mx-2 border-yellow-400 bg-amber-50">{product.specifications?.material}</span>
                    </p>

                    <hr className="border-gray-200 mt-4 border"/>

                    <p>Quantity :</p>
                    <div className="mt-2 flex gap-6 items-center">
                        <div className="flex gap-5 border w-max text-center items-center">
                            <p className="w-10 p-3 hover:bg-amber-100" onClick={removeQuantity}>-</p>
                            <p className="w-12">{quantity}</p>
                            <p className="w-10 hover:bg-amber-100 p-3" onClick={addQuantity}>+</p>
                        </div>
                        {product.inStock && <p className="text-green-400"><CheckIcon className="mx-1"/>In Stock</p>}
                    </div>

                    <div className="flex gap-4 items-center mt-4">
                        <button
                            onClick={addToCart}
                            className="w-[70%] bg-amber-300 hover:bg-amber-400 text-white font-semibold p-4 cursor-pointer"> Add
                            to Cart
                        </button>
                        <div onClick={handleFavoriteClick} className={`${wishList.some(items=>items.id===product.id) ? 'bg-amber-400 text-white':''} border p-3 cursor-pointer hover:border-yellow-400`}><FavoriteBorderIcon
                            fontSize="large"/></div>

                    </div>
                    <div className="bg-amber-50 p-6 flex flex-col gap-2 text-lg text-gray-600">
                        <p><CheckIcon className="mx-2"/>Free shipping on orders over $500</p>
                        <p><CheckIcon className="mx-2"/>30-day return policy</p>
                        <p><CheckIcon className="mx-2"/>Complimentary gift wrapping</p>
                        <p><CheckIcon className="mx-2"/>Lifetime warranty on craftsmanship</p>
                    </div>

                </div>
            </div>
            <hr className="border-gray-200 mt-4 border"/>

            {/*  Specifications*/}
            <ProductDetailsSpecification product={product}/>

            {/*    You may also like suggestions*/}
            <ProductLike product={product}/>
        </div>

    </div>

}