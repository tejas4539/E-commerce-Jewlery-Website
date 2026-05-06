export function ProductDetailsSpecification({product}) {
    return <div className="p-4 text-lg mt-2">
        <h3 className="text-2xl font-semibold  mt-2">Specifications:</h3>
        <div className="mt-4 px-4 w-[45%]">
            <div className="flex justify-between gap-10 items-center">
                <div className="w-full">
                    <p className="text-gray-600 text-md"> Material : </p>
                    <p className="mt-1"> {product.specifications?.material}</p>
                    <hr className="border-gray-200 mt-4 "/>
                </div>
                <div className="w-full">
                    <p className="text-gray-600 text-md"> Weight : </p>
                    <p className="mt-1"> {product.specifications?.weight}</p>
                    <hr className="border-gray-200 mt-4 "/>
                </div>
            </div>
            <div className="flex justify-between gap-10 items-center mt-5">
                <div className="w-full">
                    <p className="text-gray-600 text-md"> Dimension : </p>
                    <p className="mt-1"> {product.specifications?.dimensions}</p>
                    <hr className="border-gray-200 mt-4 "/>
                </div>
                <div className="w-full">
                    <p className="text-gray-600 text-md"> Gemstone : </p>
                    <p className="mt-1"> {product.specifications?.gemstone}</p>
                    <hr className="border-gray-200 mt-4 "/>
                </div>
            </div> <div className="flex justify-between gap-10 items-center mt-5">
            <div className="w-full">
                <p className="text-gray-600 text-md"> Metal Purity : </p>
                <p className="mt-1"> {product.specifications?.metal_purity}</p>
                <hr className="border-gray-200 mt-4 "/>
            </div>

        </div>
        </div>
    </div>
}