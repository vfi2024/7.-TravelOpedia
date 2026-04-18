import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Header } from "./layout/Header";
import { Footer } from "./layout/Footer";
import DestinationIndex from "./components/DestinationIndex";
import { destinationApi } from "./api/destinationApi";
import { ApiProvider } from "@reduxjs/toolkit/query/react";
import { store } from "./redux/store";
import { Provider } from "react-redux";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <div className="d-flex flex-column min-vh-100">
        <Header />
        <main className="flex-grow-1 row">
          <div className="col-12">
            <DestinationIndex />
          </div>
        </main>
        <Footer />
      </div>
    </Provider>
  </StrictMode>,
);
