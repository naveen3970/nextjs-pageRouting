import Error from '../error';
export async function getServerSideProps(context) {
  const { id } = context.params;
  const res = await fetch(`https://api.escuelajs.co/api/v1/products/${id}`);
  const errorCode = res.ok ? false : res.status
  const user = await res.json();

  return { 
    props: { user,errorCode } 
  };
}
export default  function User({errorCode,user}) {
 if (errorCode) {
    return <Error statusCode={errorCode} />
  }

    return (<>
        <div className="container-div   h-[89vh] flex justify-center items-center bg-gray-300">

             <div className="flex flex-col  md:flex-row justify-center items-center shadow-lg shadow-blue-400  max-w-2xl mx-auto rounded-tr-4xl rounded-bl-4xl overflow-hidden bg-blue-100 p-6 gap-6 ">

                <div className="flex flex-col ">
                    <img src={user.images} className="rounded-lg " />
                </div>
                <div className="flex flex-col items-center md:items-start text-center md:text-left">
                    <h2 className="text-2xl font-bold text-gray-800">
                        {user.title}
                    </h2>
                    <p className="text-sm text-gray-500 my-2">
                        {user.description}
                    </p>
                    <div className="text-lg font-semibold text-green-600">
                        Price: ${user.price}
                    </div>
                </div>
            </div>
        </div>
    </>
    )
}
