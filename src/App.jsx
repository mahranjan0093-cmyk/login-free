import Header from "./Components/Header";
import OpenBrouser from "./Components/OpenBrouser";
import LoginForm from "./Components/LoginForm";
import { useState } from "react";

function App() {
  const [show , setShow] = useState(false);
  const [open , setOpen] = useState(true);
  return (
  <div className="bg-gray-600">
      <Header />
      {open  && <OpenBrouser setShow={setShow} setOpen={setOpen}/>}
      {show && <LoginForm />}
    </div>
  )
}

export default App
