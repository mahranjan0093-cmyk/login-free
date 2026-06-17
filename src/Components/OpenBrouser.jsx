function OpenBrouser({setShow, setOpen}) {
  return (
    <div className="fixed top-0 left-0 w-full h-screen bg-gray-300/70 backdrop-blur-md flex justify-center items-center">
      <div className="w-[300px] flex flex-col gap-2 rounded-lg bg-white p-4 shadow-[0_0_10px_rgba(0,0,0,0.3]">
      <h1 className="text-center font-bold text-2xl">Continue with</h1>
      <div className="flex justify-center items-center gap-2">
      <button onClick={() => {setShow(true) , setOpen(false)}} className="blue-btn w-full">Signin</button>
      <button onClick={() => setOpen(false)} className="bg-white/80 border-2 transition duration-300 border-gray-300 hover:bg-gray-200 w-full py-[6px]">View</button>
      </div>
      </div>
    </div>
  )
}

export default OpenBrouser