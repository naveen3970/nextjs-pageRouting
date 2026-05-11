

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
        <div className="container-div h-[89vh] flex justify-center items-center bg-gray-300">
            <div className="flex flex-col md:flex-row justify-center items-center shadow-lg shadow-blue-400 max-w-2xl mx-auto rounded-tr-4xl rounded-bl-4xl overflow-hidden bg-blue-100 p-6 gap-6 ">
                <div className="flex flex-col ">
            
                    <img src={user.images[0]} alt={user.title} className="rounded-lg max-w-xs" />
                </div>
                <div className="flex flex-col items-center md:items-start text-center md:text-left">
                    <h2 className="text-2xl font-bold text-gray-800">
                        {user.title}
                    </h2>
                    <p className="text-sm text-gray-500 my-2">
                        {user.description}
                    </p>
                    <div className='flex gap-41 items-center'>
                        <div className="text-lg font-semibold text-green-600">
                            Price: ${user.price}
                        </div>
                        <button 
                            onClick={handleAddCart} 
                            className="bg-blue-600 text-white  p-1 rounded-lg hover:bg-blue-700 transition"
                        >
                            Add to cart
                        </button>
                        <button 
                            onClick={handleAddCart} 
                            className="bg-orange-600 text-white p-1 rounded-lg hover:bg-orange-400 transition"
                        >
                            Buy Now
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}