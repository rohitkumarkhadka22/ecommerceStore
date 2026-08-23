// import AppRoutes from "../routes/AppRoutes";
// import Register from "../components/forms/RegisterForm/RegisterForm";
// import Login from "../components/forms/AuthLayout/LoginForm"
// function App() {
//   return <AppRoutes />;
// }

// export default App;

import AppRoutes from "../routes/AppRoutes";
import ScrollToTop from "../components/common/ScrollToTop";

function App() {
  return (
    <>
      <ScrollToTop />
      <AppRoutes />
    </>
  );
}

export default App;