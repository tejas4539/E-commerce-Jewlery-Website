import {useContext} from "react";
import {productContext} from "./product-context.jsx";

export const useProduct=()=>{
    return useContext(productContext);
}