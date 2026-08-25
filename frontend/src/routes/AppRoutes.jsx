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

// PAYMENT
import PaymentSuccess from "../pages/PaymentSuccess";
import PaymentFailed from "../pages/PaymentFailed";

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
import AdminMessages from "../pages/admin/AdminMessages";

// PAGE TRANSITION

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

// APP ROUTES

function AppRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div key={location.pathname} className="w-full">
        <Routes location={location}>
          {/* MAIN WEBSITE */}

          <Route element={<MainLayout />}>
            {/* HOME */}
            <Route
              path="/"
              element={
                <PageTransition>
                  <Home />
                </PageTransition>
              }
            />

            {/* SHOP */}
            <Route
              path="/shop"
              element={
                <PageTransition>
                  <Shop />
                </PageTransition>
              }
            />

            {/* PRODUCT DETAILS */}
            <Route
              path="/shop/:id"
              element={
                <PageTransition>
                  <ProductById />
                </PageTransition>
              }
            />

            {/* CATEGORIES */}
            <Route
              path="/categories"
              element={
                <PageTransition>
                  <CategoriesPage />
                </PageTransition>
              }
            />

            {/* CATEGORY PRODUCTS */}
            <Route
              path="/categories/:slug"
              element={
                <PageTransition>
                  <CategoryProducts />
                </PageTransition>
              }
            />

            {/* NEW ARRIVALS */}
            <Route
              path="/new-arrivals"
              element={
                <PageTransition>
                  <NewArrivals />
                </PageTransition>
              }
            />

            {/* CART */}
            <Route
              path="/cart"
              element={
                <PageTransition>
                  <Cart />
                </PageTransition>
              }
            />

            {/* WISHLIST */}
            <Route
              path="/wishlist"
              element={
                <PageTransition>
                  <Wishlist />
                </PageTransition>
              }
            />

            {/* ABOUT */}
            <Route
              path="/about"
              element={
                <PageTransition>
                  <About />
                </PageTransition>
              }
            />

            {/* CONTACT */}
            <Route
              path="/contact"
              element={
                <PageTransition>
                  <Contact />
                </PageTransition>
              }
            />

            {/* LOGIN */}
            <Route
              path="/login"
              element={
                <PageTransition>
                  <Login />
                </PageTransition>
              }
            />

            {/* REGISTER */}
            <Route
              path="/register"
              element={
                <PageTransition>
                  <Register />
                </PageTransition>
              }
            />
          </Route>

          {/* USER PROTECTED ROUTES */}

          <Route element={<UserProtectedRoute />}>
            {/* CHECKOUT */}
            <Route
              path="/checkout"
              element={
                <PageTransition>
                  <Checkout />
                </PageTransition>
              }
            />

            {/* ORDER SUCCESS */}
            <Route
              path="/order-success"
              element={
                <PageTransition>
                  <OrderSuccess />
                </PageTransition>
              }
            />

            {/* PAYMENT SUCCESS */}
            <Route
              path="/payment-success"
              element={
                <PageTransition>
                  <PaymentSuccess />
                </PageTransition>
              }
            />

            {/* PAYMENT FAILED */}
            <Route
              path="/payment-failed"
              element={
                <PageTransition>
                  <PaymentFailed />
                </PageTransition>
              }
            />

            {/* MY ORDERS */}
            <Route
              path="/orders"
              element={
                <PageTransition>
                  <Orders />
                </PageTransition>
              }
            />

            {/* PROFILE */}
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
              {/* ADMIN DASHBOARD */}
              <Route path="/admin" element={<AdminDashboard />} />

              {/* USERS */}
              <Route path="/admin/users" element={<Users />} />

              {/* PRODUCTS */}
              <Route path="/admin/products" element={<Products />} />

              {/* CATEGORIES */}
              <Route path="/admin/categories" element={<Categories />} />

              {/* ORDERS */}
              <Route path="/admin/orders" element={<OrderManagement />} />

              {/* MESSAGES */}
              <Route path="/admin/messages" element={<AdminMessages />} />
            </Route>
          </Route>
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

export default AppRoutes;
