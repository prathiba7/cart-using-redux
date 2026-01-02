import { useDispatch ,useSelector} from "react-redux";
import { CartContainer } from "./Components/CartContainer";
import { Navbar } from "./Components/Navbar";
import { calculateTotal ,getCartItems} from "./features/cart/CartSlice";
import { useEffect } from "react";
import { Modal } from "./Components/Modal";


function App() {
    const dispatch = useDispatch()
  const { cartItems ,isLoading} = useSelector((store) => store.cart)
  const { isOpen } = useSelector((store) => store.modal)
  useEffect(() => {
      dispatch(calculateTotal()) 
  }, [cartItems])
  useEffect(() => {
    dispatch(getCartItems())
  }, [])
  if (isLoading) {
    return (
      <div className="loading">
     <h1>Loading...</h1>
      </div>
 
    )
  }

  return(
    <main>
      {isOpen && <Modal/>}
    <Navbar />
    <CartContainer/>
    </main>
  )
}
export default App;
