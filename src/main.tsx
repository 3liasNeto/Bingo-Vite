import React from "react"
import ReactDOM from "react-dom/client"
import { createBrowserRouter, RouterProvider, Navigate } from "react-router-dom"
import "./index.css"

// Layouts
import { AppLayout } from "./layouts/app-layout"
import { AuthLayout } from "./layouts/auth-layout"

// Pages
import { LoginPage } from "./pages/login"
import { DashboardPage } from "./pages/dashboard"
import { ProductsPage } from "./pages/products"
import { NewOrderPage } from "./pages/new-order"
import { CustomersPage } from "./pages/customers"
import { PendingPage } from "./pages/pending"
import { HelpdeskPage } from "./pages/helpdesk"

const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: <Navigate to="/dashboard" replace />,
      },
      {
        path: "dashboard",
        element: <DashboardPage />,
      },
      {
        path: "products",
        element: <ProductsPage />,
      },
      {
        path: "new-order",
        element: <NewOrderPage />,
      },
      {
        path: "customers",
        element: <CustomersPage />,
      },
      {
        path: "pending",
        element: <PendingPage />,
      },
      {
        path: "helpdesk",
        element: <HelpdeskPage />,
      },
    ],
  },
  {
    path: "/auth",
    element: <AuthLayout />,
    children: [
      {
        path: "login",
        element: <LoginPage />,
      },
    ],
  },
])

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
)
