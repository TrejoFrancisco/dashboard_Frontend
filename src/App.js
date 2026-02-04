import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./Login";
import DashboardPrincipal from "./views/dashboardPrincipal";
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/Panel" element={<DashboardPrincipal />} />
      </Routes>
    </Router>
  );
}

export default App;
