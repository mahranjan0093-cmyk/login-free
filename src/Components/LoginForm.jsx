
function LoginForm() {

  return (
    <div className="fixed top-0 left-0 w-full h-screen flex justify-center items-center z-50 bg-gray-400/50 backdrop-blur-md">
    <form className="w-[320px] h-[350px] bg-gray-white flex flex-col gap-2 p-4 rounded-lg bg-white shadow">
    <h1 className="text-center font-bold text-2xl mb-2">Login</h1>
      <label htmlFor="email"> Email</label>
      <input type="email" placeholder="Enter your email" />
      <label htmlFor="password"> Password</label>
      <input type="password" placeholder="Enter your password" />
      <button className="green-btn mt-3">Login</button>
      <button className="blue-btn" type="button">Signin</button>
    </form>
      
    </div>
  )
}

export default LoginForm
