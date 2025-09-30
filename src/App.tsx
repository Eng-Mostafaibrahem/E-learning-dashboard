import { QueryClientProvider } from "@tanstack/react-query";
import { AuthProvider } from "./context/AuthContext";
import { queryClient } from "./services/api";
import "./i18n";
import AppWrapper from "./AppWrapper";

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <AppWrapper />
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
