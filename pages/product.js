
import ProductCard from "./productCard";
import { products } from "./data/data";
function Product(){
 return (
   <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-7">
     {products.map((product) => (
       <ProductCard key={product.id} 
       product={product}
       />
      ))}
     
      
     
    </div>
  );

}
export default Product



     
