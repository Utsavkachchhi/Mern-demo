import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";


const Login = lazy(() => import("../pages/Auth/Login"));
const Signup = lazy(() => import("../pages/Auth/Signup"));
const NotFound = lazy(() => import("../pages/NotFound"));

const AppRouter = () => {

    return (
        <BrowserRouter>
        <Suspense fallback={<div>Loading...</div>}>
             {/* Routes */}
             <Routes>
              <Route path="/login" element={<Login/>} />
                <Route path="/signup" element={<Signup/>} />

              <Route path="*" element={<NotFound/>} />
             </Routes>
        </Suspense>
        </BrowserRouter>
    )

}


export default AppRouter;