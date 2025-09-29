import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import {ProtectedRoute, 
  PublicRoute, 
  AdminRoute, 
  RoleBasedRoute,
  MultiRoleRoute } from './RouteGuards';
import LoadingSpinner from "../component/LoadingSpinner";

const Login = lazy(() => import("../pages/Auth/Login"));
const Signup = lazy(() => import("../pages/Auth/Signup"));
const NotFound = lazy(() => import("../pages/NotFound"));
const Unauthorized = lazy(() => import("../pages/UnAuthorized/Unauthorized"));
//Protected routes
const Dashboard = lazy(() => import("../pages/Dashboard/index"));
const ViewTask = lazy(() => import("../pages/Dashboard/viewTask"));
const AddTask = lazy(() => import("../pages/Dashboard/addTask"));

const AppRouter = () => {

    return (
        <BrowserRouter>
        <Suspense fallback={<LoadingSpinner />}>
             {/* Routes */}
             <Routes>
              <Route path="/" 
              element={<PublicRoute><Login/></PublicRoute>}
               />

                <Route path="/signup" element={ <PublicRoute><Signup/></PublicRoute>} />

                <Route path="/dashboard" 
                element={ <AdminRoute><Dashboard/></AdminRoute>} 
                />
                 
                <Route path="/view-task" 
                element={ <MultiRoleRoute allowedRoles={['admin', 'user']}><ViewTask/></MultiRoleRoute>} 
                />
                <Route path="/add-task" 
                element={ <RoleBasedRoute allowedRoles={['user']}><AddTask/></RoleBasedRoute>}
               />
               <Route path="/unauthorized" element={<Unauthorized />} />
              <Route path="*" element={<NotFound/>} />
             </Routes>
        </Suspense>
        </BrowserRouter>
    )

}


export default AppRouter;