import { Routes, Route } from "react-router-dom";
import Home from "../src/Routes/Home";
import Login from "../src/Routes/Login";
import EmailVerify from "../src/Routes/EmailVerify";
import ResetPass from "../src/Routes/ResetPass";

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/emailVerify" element={<EmailVerify />} />
        <Route path="/resetPass" element={<ResetPass />} />
      </Routes>
    </div>
  );
}

export default App;
