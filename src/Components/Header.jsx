
function Header() {
  return (
    <div>
        <header className="w-full h-[80px] bg-gray-700 flex justify-between items-center p-6">
            <div className="font-bold text-white">LOGO</div>
            <ul className="flex gap-4 text-white font-bold">
                <li className="hover:text-gray-300 transition duration-300 hover:translate-y-[-2px] cursor-pointer">Home</li>
                <li className="hover:text-gray-300 transition duration-300 hover:translate-y-[-2px] cursor-pointer">Blog</li>
                <li className="hover:text-gray-300 transition duration-300 hover:translate-y-[-2px] cursor-pointer">Contact</li>
                <li className="hover:text-gray-300 transition duration-300 hover:translate-y-[-2px] cursor-pointer">About</li>
                <li className="hover:text-gray-300 transition duration-300 hover:translate-y-[-2px] cursor-pointer">purchase</li>
            </ul>
        </header>
    </div>      
  )
}

export default Header
