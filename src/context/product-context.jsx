import {createContext, useCallback, useEffect, useMemo, useState} from "react";
import axios from "axios";
import {useNavigate} from "react-router-dom";


export const productContext = createContext(null);

export const ProductContextProvider = ({children}) => {
    const [products, setProducts] = useState([]);
    const [filter, setFilter] = useState("All");
    const [materials, setMaterials] = useState([]);
    const [rating, setRating] = useState(0);
    const [sort, setSort] = useState("Popularity");
    const [price, setPrice] = useState(6000);
    const [wishList, setWishList] = useState([]);
    const [cart, setCart] = useState([]);
    const [search, setSearch] = useState("");

    const fetchProducts = useCallback(() => {
        axios.get("http://localhost:3000/products")
            .then((res) => {
                setProducts(res.data);
            })
    }, []);


    useEffect(() => {
        fetchProducts();
    }, [fetchProducts])

    const filterProducts = useMemo(() => {
        let data = [...products];
        if (filter !== "All") {
            data = data.filter((data) => data.category === filter.toLowerCase());
        }
        if (materials.length > 0) {
            const lowerMaterials = materials.map(m => m.toLowerCase());
            data = data.filter(product => lowerMaterials.includes(product.material));
        }
        if (rating !== 0 && rating !== "All Ratings") {
            data = data.filter((data) => data.rating >= rating);
        }
        data = data.filter((data) => data.price <= price);
        if (sort === "Popularity") {
            data.sort((a, b) => b.isBestSeller - a.isBestSeller);
        } else if (sort === "Low to High") {
            data.sort((a, b) => a.price - b.price);
        } else if (sort === "High to Low") {
            data.sort((a, b) => b.price - a.price);
        } else if (sort === "Latest Arrivals") {
            data.sort((a, b) => b.isNew - a.isNew);
        }

        return data

    }, [products, filter, materials, rating, sort, price]);

    const searchedProducts = useMemo(() => {
        const data = [...products];
        if (search.trim() === "") {
            return [];
        }
        const query = search.toLowerCase();

        return data.filter(item =>
            item.name.toLowerCase().includes(query) ||
            item.description.toLowerCase().includes(query) ||
            item.category.toLowerCase().includes(query)
        );
    }, [search, products])

    return <productContext.Provider value={{
        filter,
        products,
        filterProducts,
        setFilter,
        setMaterials,
        setRating,
        materials,
        sort,
        setSort,
        rating,
        setPrice,
        wishList,
        setWishList,
        cart,
        setCart,
        search,
        setSearch,
        searchedProducts
    }}>
        {children}
    </productContext.Provider>
}