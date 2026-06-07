import { Navigate } from "react-router-dom"

export function ProtectedRoute({ children }) {
  const user = JSON.parse(localStorage.getItem("currentUser"))

  return user ? children : <Navigate to="/" />
}