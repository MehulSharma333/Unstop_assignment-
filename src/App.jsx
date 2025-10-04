import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes";
import { Toaster } from "react-hot-toast";
import './App.css';
import { AuthProvider } from "./components/AuthContext";

function App() {
  return (
    <AuthProvider>
    <BrowserRouter>
      <AppRoutes />
      <Toaster position="top-right" />
    </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
