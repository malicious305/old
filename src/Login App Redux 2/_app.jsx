import React from "react";
import { BrowserRouter as Router } from "react-router-dom";
import AppRoutes from "./Login App Redux 2/AppRoutes"; // import iz Login App Redux 2
import { Provider } from "react-redux";
import { store } from "./redux/store";

const App = () => {
  return (
    <Provider store={store}>
      <Router>
        <AppRoutes />
      </Router>
    </Provider>
  );
};

export default App;
