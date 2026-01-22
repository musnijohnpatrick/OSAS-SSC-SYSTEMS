import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";


import Home from "./pages/Home";
import Announcements from "./pages/Announcements";
import About from "./pages/About";
import Reports from "./pages/Reports";
import Evaluation from "./pages/Evaluation";
import Login from "./pages/Login";


function App() {
return (
<Router>
<Navbar />
<Routes>
<Route path="/" element={<Home />} />
<Route path="/announcements" element={<Announcements />} />
<Route path="/about" element={<About />} />
<Route path="/reports" element={<Reports />} />
<Route path="/evaluation" element={<Evaluation />} />
<Route path="/login" element={<Login />} />
</Routes>
<Footer />
</Router>
);
}


export default App;