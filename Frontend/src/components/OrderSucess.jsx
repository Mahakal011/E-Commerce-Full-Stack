import Lottie from "lottie-react";
import successAnimation from "../animations/success.json";
import { Link } from 'react-router-dom'

const OrderSucess = () => {
  return (
    <div style={{ width: "30%", margin: "5% 35%", border: "2px solid grey", borderRadius: "10px", padding: "35px" }}>
      <Lottie
        animationData={successAnimation}
        loop={true}
      />
      <br />
      <h3 style={{ color: "green" }}>Your order has been placed successfully!</h3><br />
      <Link to="/" >
        <button
          className="btn btn-warning"
        >
          Continue Shopping...
        </button>
      </Link>
    </div>

  );
}
export default OrderSucess