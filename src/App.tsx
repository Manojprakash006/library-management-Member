import { BrowserRouter, } from "react-router-dom";
import AppRoutes from "./Routes/AppRoutes";
import { Provider } from "react-redux";
import { Store } from "./store/store";



const App = () => {
  return (
    <BrowserRouter>
      <Provider store={Store}>
        <AppRoutes />
      </Provider>
    </BrowserRouter>
  );
};


export default App;
