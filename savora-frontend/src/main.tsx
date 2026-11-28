import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { AuthProvider } from "./context/AuthContext.tsx";
import { CartProvider } from "./context/CartContext.tsx";
import { CustomerOrderProvider } from "./context/CustomerOrderContext.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AuthProvider>
      <CartProvider>
        <CustomerOrderProvider>
          <App />
        </CustomerOrderProvider>
      </CartProvider>
    </AuthProvider>
  </StrictMode>
);
