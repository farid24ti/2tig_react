import './assets/tailwind.css';
import React from "react"
import { Route, Routes } from "react-router-dom"
import { Suspense } from "react";
const Dashboard = React.lazy(() => import("./pages/Dashboard"))
const Orders = React.lazy(() => import("./pages/Orders"))
const Customers = React.lazy(() => import("./pages/Customers")) 
const NotFound = React.lazy(() => import("./pages/NotFound")) 
const MainLayout = React.lazy(() => import("./layouts/MainLayout")) 
const AuthLayout = React.lazy(() => import("./layouts/AuthLayout")) 
const Login = React.lazy(() => import("./pages/auth/Login"))  
const Register = React.lazy(() => import("./pages/auth/Register"))  
const Forgot = React.lazy(() => import("./pages/auth/Forgot"))  
const Loading = React.lazy(() => import("./components/Loading"))

function App() {

  return (
    <Suspense fallback={<Loading />}>
		   <Routes>
          <Route element={<MainLayout />} > 
            <Route path="/" element={<Dashboard />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/customers" element={<Customers />} />
            <Route path="*" element={<NotFound />} />
          </Route>

          <Route element={<AuthLayout />} >
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/forgot" element={<Forgot />} />
          </Route>
       </Routes>
    </Suspense>
  )
}

export default App

