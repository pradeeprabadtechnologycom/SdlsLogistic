// src/App.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";

import React from "react";
import AppRouter from "./routes/Router.jsx";
// import { UserProvider } from "./context/userContext.jsx";
// import { CartProvider } from "./context/cartContext.jsx";

function App() {
  return (
    <>
      {/* <CartProvider> */}
        {/* <UserProvider> */}
          <AppRouter />
        {/* </UserProvider> */}
      {/* </CartProvider> */}
    </>
  );
}

export default App;
