import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import RegisterIntern from "./pages/RegisterIntern";
import ViewInterns from "./pages/ViewInterns";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  return (
    <BrowserRouter>
    <>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/admin" element={ <ProtectedRoute> <AdminDashboard /> </ProtectedRoute>} />
        <Route path="/register" element={<ProtectedRoute> <RegisterIntern /> </ProtectedRoute>} />
        <Route path="/register/:id" element={<ProtectedRoute> <RegisterIntern /> </ProtectedRoute>} />
        <Route path="/view" element={<ProtectedRoute> <ViewInterns /> </ProtectedRoute>} />
      </Routes>
       <ToastContainer
          position="top-right"
          autoClose={2500}
          hideProgressBar={false}
          closeOnClick
          pauseOnHover
          theme="colored"
        />
      </>
    </BrowserRouter>
  );
}

export default App;