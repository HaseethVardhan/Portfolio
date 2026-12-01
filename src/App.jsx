import { Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import ThemeToggle from "./components/ThemeToggle";
import Home from "./pages/Home";
import BlogDetail from "./pages/BlogDetail";


function App() {
  return (
    <ThemeProvider>
      <ThemeToggle />
      <Routes>
        <Route 
          path="/"
          element={
            <Home />
          }
        />
        <Route 
          path="/blogs/:slug"
          element={
            <BlogDetail />
          }
        />
      </Routes>
    </ThemeProvider>
  )
}

export default App
