import { Navbar } from "./widget/navbar/navbar"
import { Main } from "./widget/main/main"
import { Footer } from "./widget/footer/footer"
import { RefsProvider } from "./widget/navbar/request-navbar/RefsProvider"
import { ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';


function App() {

  return (
    <>
    <RefsProvider>
    <Navbar/>
    <Main/>
    <Footer/>
   <ToastContainer position="top-right" autoClose={3000} />
    </RefsProvider>
  


    </>
  )
}

export default App
