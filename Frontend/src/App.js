import { Routes, Route } from "react-router-dom";
import MainContent from "./components/MainContent";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import AllDocuments from "./pages/AllDocuments";
import ChatPage from "./pages/ChatPage";
import { PrivateRoute, PublicRoute } from "./routes/AuthRoutes";

import "./App.css";

export default function App() {
  return (
    <div className="app">
      <Routes>

        <Route
          path="/"
          element={
            <PrivateRoute>
              <MainContent />
            </PrivateRoute>
          }
        >
          {/* Nested Routes */}
          <Route index element={<ChatPage />} />
          <Route path="documents" element={<AllDocuments />} />
        </Route>

        <Route
          path="/login"
          element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          }
        />

        <Route
          path="/signup"
          element={
            <PublicRoute>
              <Signup />
            </PublicRoute>
          }
        />

      </Routes>
    </div>
  );
}
