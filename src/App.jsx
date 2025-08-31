import { BrowserRouter, Route, Routes } from "react-router";
import "./App.css";
import GlobalStyles from "./styles/GlobalStyles";
import Login from "./pages/LoginPage";
import { useReducer } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AppContext, initialState, reducer } from "./context/Appcontext";
import Dashboard from "./pages/Dashboard";
import ProtectedRoutes from "./components/ProtectedRoutes";

function App() {
  const [state, dispatch] = useReducer(reducer, initialState);

  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 1000 * 60 * 5,
      },
    },
  });

  return (
    <QueryClientProvider client={queryClient}>
      <AppContext.Provider value={{ state, dispatch }}>
        <GlobalStyles />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Login replace />} />
            <Route element={<ProtectedRoutes />}>
              <Route path="/dashboard" element={<Dashboard />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </AppContext.Provider>
    </QueryClientProvider>
  );
}

export default App;
