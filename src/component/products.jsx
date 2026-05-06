import {useProduct} from "../context/useProducts.jsx";
import {ProductCard} from "./productCard.jsx";
import {useNavigate} from "react-router-dom";

export function Products() {
    const {filterProducts} = useProduct();
    const navigate = useNavigate();
    const handleProductDetails=(id)=>{
        navigate(`/product/${id}`);
    }
    return <section>
        {filterProducts.length > 0 ?
            <div className="grid grid-cols-3 gap-6 h-[750px] overflow-auto no-scrollbar p-4">

                {filterProducts.map(product => {
                    return <div onClick={()=>handleProductDetails(product.id)} key={product.id} className="cursor-pointer">
                        <ProductCard collection={product}  />
                        </div>
                })
                }

            </div>
            : <div>
                <h3 className="text-5xl font-bold text-center mt-4">No Products found ...</h3>
            </div>
        }
    </section>
}