import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home.jsx";
import About from "../pages/About.jsx";
import Contact from "../pages/Contact.jsx";
import Service from "../pages/Service.jsx";
import SignIn from "../pages/dashboard/SignIn.jsx";
import SignUp from "../pages/dashboard/SignUp.jsx";
import WebsiteLayout from "./Layout/WebsiteLayout.jsx";
import Dashboard from "../pages/dashboard/Dashboard.jsx";
import DashboarLayout from "./Layout/DashboardLayout.jsx";
import ServiceDetails from "../pages/ServiceDetails.jsx";
import NotFound from "../pages/NotFound.jsx";
import ProtectedRoute from "./ProtectedRoute.jsx";

const AppRoutes = () => {

    return ( 
        <>
           <Routes>
                 <Route path="/home" element={<WebsiteLayout><Home /></WebsiteLayout>} />
                 <Route path="/about/:section/:id" element={<WebsiteLayout><About /></WebsiteLayout>} />
                 <Route path="/contact" element={<WebsiteLayout><Contact /></WebsiteLayout>} />
                 <Route path="/service" element={<WebsiteLayout><Service /></WebsiteLayout>} />
                 <Route path="/service/:id" element={<WebsiteLayout><ServiceDetails /></WebsiteLayout>} />



                 <Route path="/signin" element={<SignIn />} />
                 <Route path="/signup" element={<SignUp />} />
                 <Route path="/dashboard" element={
                  <ProtectedRoute>
                    <DashboarLayout>
                      <Dashboard />
                    </DashboarLayout>
                  </ProtectedRoute>
                  } />

                 <Route path="*" element={<NotFound />} />
          </Routes>
       
        </>  
     );
}
 
export default AppRoutes;