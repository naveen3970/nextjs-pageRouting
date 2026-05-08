import Link from "next/link";

function ProductCard({ product }){
     return (
        
        <div className="shadow-lg rounded-lg p-5 shadow-blue-400 transition duration-500 hover:scale-105">

    <div  className="text-center">
        <Link href={`/product/${product.id}`}>
        <img src={product.images} className="rounded-lg"/>

        </Link>
      <div className="font-bold">{product.title}</div>
      
      <p>
        <span>
           
        {product.description.length>30?`${product.description.slice(0,30)}...`:product.description}
        </span>
        </p>
      <span>Price:${product.price}</span>
    </div>

    </div>
  );
}
export default ProductCard