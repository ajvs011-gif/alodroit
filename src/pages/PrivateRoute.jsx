import { Navigate } from 'react-router-dom';

export default function PrivateRoute({ children }) {
  const token = localStorage.getItem('token'); // ou sessionStorage selon ton choix

  if (!token) {
    // Rediriger vers /login si pas connecté
    return <Navigate to="/login" replace />;
  }

  // Afficher la page protégée
  return children;
}
//         type="text"