import {useCallback, useEffect, useState} from "react";
import axios from "axios";
import {ProductCard} from "./productCard.jsx";
import {useNavigate} from "react-router-dom";

export function ProductLike({product}) {
    const [productLike, setProductLike] = useState([]);
    const navigate = useNavigate();
    const LoadProductLikes = useCallback(() => {
        axios.get("http://localhost:3000/products").then((response) => {
            let likeProduct = response.data.filter(item => item.category === product.category && item.id !== product.id);
            setProductLike(likeProduct);
        })
    }, [product]);
    useEffect(() => {
        LoadProductLikes();
    }, [product, LoadProductLikes]);

    function handelNavigateClick(id) {
        navigate(`/product/${id}`);
    }

    return (
        <div className="p-4">
            <h3 className="text-3xl font-semibold font-seri0f">You may also Like</h3>
            <div className="grid grid-cols-4 gap-6 mt-5 cursor-pointer">
                {productLike.map((item) => {
                    return <div key={item.id} onClick={() => handelNavigateClick(item.id)}>;
                        <ProductCard collection={item}/>
                    </div>
                })}
            </div>
        </div>
    )
}