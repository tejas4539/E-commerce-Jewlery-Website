import {FavoriteBorder, Person2Outlined, Search, ShoppingCartOutlined} from "@mui/icons-material";
import {Link, useNavigate} from "react-router-dom";
import {useProduct} from "../context/useProducts.jsx";
import {useEffect, useMemo, useState} from "react";

export function Header() {
    const {setFilter,wishList,cart,setSearch} = useProduct();

    const navigate = useNavigate();
    const [searchData,setSearchData]=useState("");
    const navItems = [
        {label: "All"},
        {label: "Necklaces"},
        {label: "Rings"},
        {label: "Bracelets"},
        {label: "Earrings"},
        {label: "Collections"},
    ];

    function handleNavClick(navItems) {
        if (navItems.label==="Collections") {
            setFilter("All");
        }
        else{
            setFilter(navItems.label);
        }
        navigate('/shop');
    }
    function handleSearchChange(e) {
        let value=e.target.value;
        setSearchData(value);
    }
    function handleSearch(e){
        e.preventDefault();
        setSearch(searchData);
        setSearchData("");
        navigate('/search');
    }

    return (
        <header className="sticky top-0 w-full z-50">
            {/* offer heading*/}
            <div className="bg-black text-white text-center p-2">
                <p>Free Shipping on Orders Over $500 | Complimentary Gift Wrapping</p>
            </div>

            {/* Navbar started*/}
            <nav className="flex p-4 justify-around items-center bg-white text-black shadow-lg">
                <h1 className="text-amber-500 font-serif text-5xl font-bold">
                    <Link to='/'>LUXE</Link>
                </h1>

                {/* navItems display*/}

                <div className="flex items-center gap-8 ">
                    {navItems.map((navItems, index) => {
                        return <button key={index} className="hover:text-yellow-500 cursor-pointer" value={navItems}
                                       onClick={()=>handleNavClick(navItems)}>{navItems.label}</button>;
                    })}
                </div>

                {/* nav Searchbar*/}

                <div className="flex w-[30%] items-center gap-8 ">
                   <form className="border py-2  w-full flex gap-2 px-3 justify-between" onSubmit={handleSearch}>
                       <input type="text" placeholder="Search for jewelry"
                              className="placeholder:text-gray-400 focus:outline-none" value={searchData} onChange={handleSearchChange}/>

                       <button type="submit" className="cursor-pointer h-full"><Search/></button>
                   </form>
                </div>

                <div className="flex items-center gap-6">
                    <div className="relative cursor-pointer hover:text-yellow-500" onClick={()=>navigate('/wishlist')}>
                        <FavoriteBorder />
                        <p className="absolute -top-3 -right-2 bg-amber-500  px-1.5 rounded-[50%]   text-white">{wishList.length}</p>
                    </div>
                    <div className="relative cursor-pointer hover:text-yellow-500" onClick={()=>navigate('/cart')}>
                        <ShoppingCartOutlined />
                        <p className="absolute -top-3 -right-2 bg-amber-500  px-1.5 rounded-[50%]   text-white">{cart.length}</p>
                    </div>
                    <div className="hover:text-yellow-500 cursor-pointer" onClick={()=>navigate('/profile')}>
                        <Person2Outlined/>
                    </div>
                </div>
            </nav>
        </header>
    );
}
