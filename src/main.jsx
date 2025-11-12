import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import About from "./Pages/About.jsx";
import Contact from "./Pages/Contact.jsx";
import Cart from "./Pages/Cart.jsx";
import Products from "./Pages/Products.jsx";
import Product from "./Pages/Product.jsx";
import Home from "./Pages/Home.jsx";
import { Provider } from "react-redux";
import { store } from "./store.js";
import { ShopProvider } from "./ShopContext.jsx";

const routerProvider = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <Products />,
      },
      {
        path: "/about",
        element: <About />,
      },
      {
        path: "/contact",
        element: <Contact />,
      },
      {
        path: "/cart",
        element: <Cart />,
      },
      {
        path: "/products",
        element: <Products />,
      },
      {
        path: "/product-details/:id",
        element: <Product />,
      },
    ],
  },
]);
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ShopProvider>
      <Provider store={store}>
        <RouterProvider router={routerProvider} />
      </Provider>
    </ShopProvider>
  </StrictMode>
);
