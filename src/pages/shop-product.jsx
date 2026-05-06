import { useProduct } from "../context/useProducts.jsx";
import { FilterProduct } from "../component/filter.jsx";
import { Products } from "../component/products.jsx";

export function ShopProduct() {
  const { filterProducts, sort, setSort } = useProduct();

  const handleSortChange = (e) => {
    setSort(e.target.value);
  };
  return (
    <section className="container px-10 p-4 mx-auto">
      {/*no of products and sorting*/}
      <div className="flex justify-between items-center textl">
        <div>
          <h3 className="text-4xl font-semibold font-serif">Shop Jewelry</h3>
          <p>{filterProducts.length} products found</p>
        </div>
        <div className="">
          <select
            className="shadow-lg  p-2 px-4 flex cursor-pointer"
            onChange={handleSortChange}
          >
            <option value="Popularity">Sort by :Popularity</option>
            <option value="Low to High">Price :Low to High</option>
            <option value="High to Low">Price :High to Low</option>
            <option value="Latest Arrivals">Latest Arrivals</option>
          </select>
        </div>
      </div>

      {/*    main product and filter section*/}

      <div className="mt-5">
        <div className="grid grid-cols-10 gap-6">
          <div className="col-span-2">
            <FilterProduct />
          </div>
          <div className="col-span-8">
            <Products />
          </div>
        </div>
      </div>
    </section>
  );
}
