import Error from './error';
import ProductCard from "./productCard";
export async function getServerSideProps() {
const res=await fetch(" https://api.escuelajs.co/api/v1/products?offset=0&limit=30") 
 const errorCode = res.ok ? false : res.status

const data = await res.json();
 return {
   props: { data,errorCode}
   };
}


function Product({data,errorCode}){
  console.log(data);
 if (errorCode) {
    return <Error statusCode={errorCode} />
  }

 return (
  <>
   <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 pb-15">
     {data.map((product) => (
       <ProductCard key={product.id} 
       data={product}
       />
      ))}

    </div>
    </>
  );

}
export default Product



     
