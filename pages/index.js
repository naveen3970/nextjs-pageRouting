
export default function Home() {
  return (
    <>

      <div className="flex justify-around h-[92vh]">

       
         <div className="flex justify-center flex-col gap-10">
          <img
            src="https://images.pexels.com/photos/62689/pexels-photo-62689.jpeg"
            alt="Business Scene"
            className="w-[40vw] h-[40vh] object-cover rounded-bl-[100px] rounded-tr-[100px] shadow-lg"
          />
<p >
            Quality is the best business plan.
          </p>
        </div>
         <div className="flex justify-center flex-col gap-10">
          <p className="text-5xl">Lingopolo</p>
          <p className="text-xl text-gray-400">
            Quality is the best business plan.
          </p>
        </div>
      </div>

    </>
  )
}