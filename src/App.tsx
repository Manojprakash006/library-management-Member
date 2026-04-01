import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./Routes/AppRoutes";
import { Provider } from "react-redux";
import { Store } from "./store/store";
import ScrollToTop from "./Components/ScrollToTop";

const App = () => {

  return (
    <BrowserRouter>
      <Provider store={Store}>
        <ScrollToTop />
          <AppRoutes />
      </Provider>
    </BrowserRouter>
  );
};

export default App;