import {useProduct} from "../context/useProducts.jsx";
import {Search} from "@mui/icons-material";
import {useNavigate} from "react-router-dom";
import {ProductCard} from "../component/productCard.jsx";
import SearchIcon from '@mui/icons-material/Search';
import {useState} from "react";

export function SearchProduct() {
    const {search, setSearch, searchedProducts} = useProduct();
    let result = search;
    const [searchData, setSearchData] = useState("");
    const navigate = useNavigate();

    function handleSearchChange(e) {
        let value = e.target.value;
        setSearchData(value);
    }

    function handleSearch(e) {
        e.preventDefault();
        setSearch(searchData);
        setSearchData("");
        navigate('/search');
    }

    return <div className="mt-3 p-6 text-xl">
        <div>
            <h3 className="text-5xl font-semibold font-serif">Search Results</h3>
            <p className="mt-2"> {searchedProducts.length} results found for " {result}"</p>

            <div className="flex w-[50%] items-center gap-8 mt-8 ">
                <form className="border border-amber-400 py-2  w-full flex gap-2 px-3 justify-between"
                      onSubmit={handleSearch}>
                    <input type="text" placeholder="Search for jewelry"
                           className="placeholder:text-gray-400 focus:outline-none" value={searchData}
                           onChange={handleSearchChange}/>

                    <button type="submit" className="cursor-pointer h-full"><Search/></button>
                </form>
            </div>
        </div>
        {
            searchedProducts.length > 0 ? <div className="flex flex-wrap  justify-center mt-15 gap-6">
                    {
                        searchedProducts.map((product) => {
                            return <div onClick={() => navigate('/product/' + product.id)} className="w-[400px]">
                                <ProductCard collection={product}/>
                            </div>
                        })
                    }

                </div>


                : <div className="mt-20 flex flex-col items-center justify-center mt-10 ">
                    <div
                        className="h-30 w-30 rounded-full mt-5 flex justify-center items-center bg-(--color-beige-light) text-gray-400 font-bold">
                        <SearchIcon sx={{fontSize: 60}}/>
                    </div>
                    <h3 className="font-semibold font-serif  text-4xl">No Result Found</h3>
                    <p className="mt-5">We couldn't find any products matching "{search}". Try adjusting your search or browse our
                        collections.</p>

                    <button onClick={() => navigate('/shop')}
                            className="bg-amber-300 hover:bg-amber-500 text-white p-4 mt-15 w-70 cursor-pointer">Browse
                        All Products
                    </button>
                </div>
        }
    </div>
}