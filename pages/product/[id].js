

import Error from '../error';

import UserCart from '../store';
import { useRouter } from 'next/navigation';
export async function getServerSideProps(context) {
    const { id } = context.params;
    try {
        const res = await fetch(`https://api.escuelajs.co/api/v1/products/${id}`);
        const errorCode = res.ok ? false : res.status;
        
        if (errorCode) {
            return { props: { errorCode } };
        }

        const user = await res.json();
        return {
            props: { user, errorCode: false }
        };
    } catch (error) {
        return { props: { errorCode: 500 } };
    }
}

export default function User({ errorCode, user }) {
    const router = useRouter();
    const addToCart = UserCart((state) => state.addToCart);

    if (errorCode) {
        return <Error statusCode={errorCode} />
    }
    const handleAddCart = () => {
        addToCart(user);
        router.push("/cart");
    }

     return (
    <div className="w-[97vw] min-h-screen flex justify-center items-center p-6">

      <div className="flex flex-col md:flex-row gap-8 bg-gray-200 p-6 rounded-xl shadow-lg max-w-4xl">

     
        <div className="flex justify-center items-center w-full md:w-1/2">
          <img
            src={user.images}
            alt={user.title}
            className="h-72 object-contain bg-white p-4 rounded-lg"
          />
        </div>

  
        <div className="flex flex-col justify-center w-full md:w-1/2">

          <h1 className="text-2xl font-bold text-gray-800">
            {user.title}
          </h1>

          <p className="text-gray-600 mt-4">
            {user.description}
          </p>

          <h2 className="text-2xl font-semibold text-green-600 mt-4">
            ${user.price}
          </h2>

          <div className="flex gap-4 mt-6">


          
            <button
              onClick={handleAddCart}
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg"
            >
              Add To Cart
            </button>
           
              <button className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-lg">
                Go To Cart
              </button>

          </div>
        </div>
      </div>
    </div>
  );
}