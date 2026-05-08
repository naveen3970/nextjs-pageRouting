
import { products } from '../data/data';
import { useRouter } from 'next/router';

export default function User() {
    const router = useRouter();
    const { id } = router.query;

    const product = products.find((u) => u.id === id);

    if (!product) return <p>Loading or User Not Found...</p>;

    return (<>
        <div className="container-div   h-[89vh] flex justify-center items-center bg-gray-300">

             <div className="flex flex-col  md:flex-row justify-center items-center shadow-lg shadow-blue-400  max-w-2xl mx-auto rounded-tr-4xl rounded-bl-4xl overflow-hidden bg-blue-100 p-6 gap-6 ">

                <div className="flex flex-col ">
                    <img src={product.images} className="rounded-lg " />
                </div>
                <div className="flex flex-col items-center md:items-start text-center md:text-left">
                    <h2 className="text-2xl font-bold text-gray-800">
                        {product.title}
                    </h2>
                    <p className="text-sm text-gray-500 my-2">
                        {product.description}
                    </p>
                    <div className="text-lg font-semibold text-green-600">
                        Price: ${product.price}
                    </div>
                </div>
            </div>
        </div>
    </>
    )
}
