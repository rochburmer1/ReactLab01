import { Routes, Route, Navigate } from "react-router-dom";
import AppProvider from "./data/AppProvider";
import RootLayout from "./layouts/RootLayout";

// Importy wszystkich stron
import Lab01 from "./pages/Lab01";
import Lab02 from "./pages/Lab02";
import Lab03 from "./pages/Lab03";
import Lab04 from "./pages/Lab04";
import AddForm from "./pages/AddForm";
import EditForm from "./pages/EditForm";
import NotFound from "./pages/NotFound";
import Lab5Page from "./pages/Lab5Page";

// ✅ NOWOŚĆ: Importujemy 2 nowe komponenty stron
import UserDetailsPage from "./pages/UserDetailsPage";
import PostCommentsPage from "./pages/PostCommentsPage";

function App() {
  return (
    <AppProvider>
      <Routes>
        <Route path="/" element={<RootLayout />}>
          
          {/* Przekierowanie ze strony głównej */}
          <Route index element={<Navigate to="/lab01" replace />} />

          {/* Definicje wszystkich ścieżek */}
          <Route path="/home" element={<Lab01 />} />
          <Route path="/lab01" element={<Lab01 />} />
          <Route path="/lab02" element={<Lab02 />} />
          <Route path="/lab03" element={<Lab03 />} />
          
          <Route path="/lab04" element={<Lab04 />} />
          <Route path="/lab04/add" element={<AddForm />} />
          <Route path="/lab04/edit/:id" element={<EditForm />} />

          <Route path="/lab5" element={<Lab5Page />} />

          {/* ✅ NOWOŚĆ: Dynamiczne ścieżki dla Zadania 5 */}
          {/* Ścieżka dla szczegółów użytkownika (Zadanie 5.1) */}
          <Route path="/lab5/users/:id" element={<UserDetailsPage />} />

          {/* Ścieżka dla komentarzy do posta (Zadanie 5.3) */}
          <Route path="/lab5/posts/:id/comments" element={<PostCommentsPage />} />

          {/* Strona 404 */}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </AppProvider>
  );
}

export default App;