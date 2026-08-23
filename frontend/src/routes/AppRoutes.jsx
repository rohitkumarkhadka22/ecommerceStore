import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

import MainLayout from "../layouts/MainLayout";
import AdminLayout from "../layouts/AdminLayout";

// MAIN WEBSITE
import Home from "../pages/Home/Home";
import Shop from "../pages/Shop";
import Cart from "../pages/Cart";
import Wishlist from "../pages/Wishlist";
import Checkout from "../pages/Checkout";

import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";

import CategoriesPage from "../pages/Categories";
import CategoryProducts from "../pages/CategoryProducts";
import NewArrivals from "../pages/NewArrivals";
import About from "../pages/About";
import Contact from "../pages/Contact";
import Orders from "../pages/Orders";
import OrderSuccess from "../pages/OrderSuccess";
import Profile from "../pages/Profile";
// PRODUCT
import ProductById from "../components/Product/ProductById";

// USER PROTECTED
import UserProtectedRoute from "../components/common/UserProtectedRoute";

// ADMIN

import ProtectedRoute from "../components/common/ProtectedRoute";
import AdminDashboard from "../pages/admin/AdminDashboard";
import Users from "../pages/admin/user";
import Products from "../pages/admin/Products";
import Categories from "../pages/admin/Categories";
import OrderManagement from "../pages/admin/OrderManagement";

function PageTransition({ children }) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 20,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      exit={{
        opacity: 0,
        y: -10,
      }}
      transition={{
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="w-full"
    >
      {children}
    </motion.div>
  );
}

function AppRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div key={location.pathname} className="w-full">
        <Routes location={location}>
          {/* MAIN WEBSITE */}

          <Route element={<MainLayout />}>
            <Route
              path="/"
              element={
                <PageTransition>
                  <Home />
                </PageTransition>
              }
            />

            <Route
              path="/shop"
              element={
                <PageTransition>
                  <Shop />
                </PageTransition>
              }
            />

            <Route
              path="/categories"
              element={
                <PageTransition>
                  <CategoriesPage />
                </PageTransition>
              }
            />

            <Route
              path="/new-arrivals"
              element={
                <PageTransition>
                  <NewArrivals />
                </PageTransition>
              }
            />

            <Route
              path="/categories/:slug"
              element={
                <PageTransition>
                  <CategoryProducts />
                </PageTransition>
              }
            />

            <Route
              path="/shop/:id"
              element={
                <PageTransition>
                  <ProductById />
                </PageTransition>
              }
            />

            <Route
              path="/cart"
              element={
                <PageTransition>
                  <Cart />
                </PageTransition>
              }
            />

            <Route
              path="/wishlist"
              element={
                <PageTransition>
                  <Wishlist />
                </PageTransition>
              }
            />

            <Route
              path="/about"
              element={
                <PageTransition>
                  <About />
                </PageTransition>
              }
            />

            <Route
              path="/contact"
              element={
                <PageTransition>
                  <Contact />
                </PageTransition>
              }
            />

            <Route
              path="/login"
              element={
                <PageTransition>
                  <Login />
                </PageTransition>
              }
            />

            <Route
              path="/register"
              element={
                <PageTransition>
                  <Register />
                </PageTransition>
              }
            />
          </Route>

          {/* PROTECTED USER ROUTES */}

          <Route element={<UserProtectedRoute />}>
            <Route
              path="/checkout"
              element={
                <PageTransition>
                  <Checkout />
                </PageTransition>
              }
            />

            <Route
              path="/order-success"
              element={
                <PageTransition>
                  <OrderSuccess />
                </PageTransition>
              }
            />

            <Route
              path="/orders"
              element={
                <PageTransition>
                  <Orders />
                </PageTransition>
              }
            />

            <Route
              path="/profile"
              element={
                <PageTransition>
                  <Profile />
                </PageTransition>
              }
            />
          </Route>

          {/* ADMIN ROUTES */}
          <Route element={<ProtectedRoute />}>
            <Route element={<AdminLayout />}>
              <Route path="/admin" element={<AdminDashboard />} />

              <Route path="/admin/users" element={<Users />} />

              <Route path="/admin/products" element={<Products />} />

              <Route path="/admin/categories" element={<Categories />} />

              <Route path="/admin/orders" element={<OrderManagement />} />
            </Route>
          </Route>
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

export default AppRoutes;
