import { useProduct } from "../context/useProducts.jsx";

export function FilterProduct() {
  const {
    filter,
    setFilter,
    setMaterials,
    setRating,
    materials,
    rating,
    setPrice,
  } = useProduct();
  const clearFilter = (e) => {
    e.preventDefault();
    setFilter("All");
    setMaterials([]);
    setRating("");
  };
  const handleFilterClick = (e) => {
    setFilter(e.target.value);
  };

  const handleMaterialClick = (e) => {
    let value = e.target.value;
    if (materials.includes(value)) {
      setMaterials((prev) => {
        return prev.filter((e) => e.toLowerCase() !== value.toLowerCase());
      });
    } else {
      setMaterials((prev) => [...prev, value]);
    }
  };
  const handleRatingClick = (e) => {
    setRating(e.target.value);
  };
  const handlePriceChange = (e) => {
    const value = e.target.value;
    setPrice(value);
  };
  const categoryNames = ["All", "Necklaces", "Rings", "Bracelets", "Earrings"];
  const Material = ["Gold", "Silver", "Platinum", "Diamond", "Pearl"];
  const Ratings = ["4.5", "4", "3.5", "All Ratings"];
  return (
    <aside className="border p-4">
      <div className="flex justify-between items-center">
        <h3 className="text-3xl font-semibold font-serif">Filters</h3>
        <a href="#" className="text-amber-400 underline" onClick={clearFilter}>
          Clear all
        </a>
      </div>

      {/*    category*/}
      <div className="p-2">
        <h4 className="text-2xl font-semibold mt-4 font-mono ">Category</h4>
        {categoryNames.map((category) => {
          let value = category;
          return (
            <div className="flex items-center gap-4 mt-1" key={category}>
              <input
                type="radio"
                name="categoryNames"
                value={category}
                className="h-4 w-4 cursor-pointer"
                onChange={handleFilterClick}
                checked={filter === value}
              />
              <label htmlFor="categoryNames">{category}</label>
            </div>
          );
        })}
      </div>

      <hr className="mt-5  border border-gray-400 " />

      {/*    Material*/}
      <div className="p-2">
        <h4 className="text-2xl font-semibold mt-4 font-mono">Material</h4>
        {Material.map((material) => {
          let value = material;
          return (
            <div className="flex items-center gap-4 mt-1" key={material}>
              <input
                type="checkbox"
                value={material}
                className="h-4 w-4 cursor-pointer"
                onChange={handleMaterialClick}
                checked={materials.includes(value)}
              />
              <label htmlFor="Material">{material}</label>
            </div>
          );
        })}
      </div>
      <hr className="mt-5  border border-gray-400 " />
      {/*    Price Range*/}
      <div className="p-2">
        <h4 className="text-2xl font-semibold mt-4 font-mono">Price Range</h4>
        <input
          type="range"
          className="w-full mt-2 accent-amber-400 cursor-pointer"
          min={0}
          max={5700}
          onChange={handlePriceChange}
        />
        <div className="flex justify-between items-center text-sm font-semibold">
          <p>Rs:0</p>
          <p>Rs:5700</p>
        </div>
      </div>
      <hr className="mt-5  border border-gray-400 " />

      {/*Ratings*/}
      <div className="p-2">
        <h4 className="text-2xl font-semibold mt-4 font-mono ">
          Minimum Rating
        </h4>
        {Ratings.map((r) => {
          return (
            <div className="flex items-center gap-3 mt-1" key={r}>
              <input
                type="radio"
                name="rating"
                value={r}
                className="h-4 w-4 cursor-pointer"
                onChange={handleRatingClick}
                checked={rating === r}
              />
              <label htmlFor="Ratings">{r}+ stars</label>
            </div>
          );
        })}
      </div>

      <hr className="mt-5  border border-gray-400 " />

      {/*    Availability*/}
      <div className="p-2">
        <h4 className="text-2xl font-semibold mt-4 font-mono">Availability</h4>
        <div className="flex items-center gap-3 mt-1">
          <input className="h-4 w-4" type="checkbox cursor-pointer" />
          <label htmlFor="Stock">In Stock Only</label>
        </div>
      </div>
    </aside>
  );
}
