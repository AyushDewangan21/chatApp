import "./App.css";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import NotFound from "./pages/NotFound";
import Layout from "./pages/Layout";
import Hero from "./pages/Hero";
import PrivateRoute from "./PrivateRoute";
import Chat from "./pages/Chat";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route
          path="/hero"
          element={
            <PrivateRoute>
              <Hero />
            </PrivateRoute>
          }
        />

        <Route path="/hero" element={<Hero />} />
        <Route path="/chat" element={<Chat />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;
