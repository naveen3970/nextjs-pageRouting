function Error({ statusCode }) {
   
    
  return (
      <div className="flex items-center justify-center flex-col h-[90vh]">
    <p className="text-base font-semibold text-red-600">{statusCode}</p>
    <h3 className="mt-4 text-5xl font-semibold tracking-tight text-balance text-gray-900 sm:text-7xl">{statusCode
        ? ` Error occurred on server`
        : 'Error occurred on client'}</h3>
    <div className="mt-10 flex items-center justify-center gap-x-6">
      <a href="/product" class="rounded-md bg-blue-300 px-5 p-2.5  text-sm font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"> back </a>
      
    </div>
  </div>
  )
}
 

 
export default Error

