import { BrowserRouter, Routes, Route } from "react-router-dom";
import {useState} from 'react';



import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import RegisterInterns from "./pages/RegisterIntern";
import ViewInterns from "./pages/ViewInterns";

function App() {
  const [interns, setInterns] = useState([]);
  const addIntern = (newIntern) => {
    setInterns([...interns, newIntern]);
  };
  const deleteIntern = (index) => {
  const updatedInterns = interns.filter((intern, i) => i !== index);
  setInterns(updatedInterns);
};
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/register" element={<RegisterInterns addIntern={addIntern} />} />
        <Route path="/view" element={<ViewInterns interns={interns} deleteIntern={deleteIntern}/>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;