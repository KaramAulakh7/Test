import { useSelector } from "react-redux"
import { Navigate } from "react-router-dom"
import type { StoreModel } from "../redux/slices/store"

export const LoginGuard = ( Component: any ) => {
  const isAccess = useSelector((store: StoreModel) => store.auth.token)
  return !isAccess ? <Component /> : <Navigate to='/' replace />
}

export const Guard = ( Component: any ) => {
  const isAccess = useSelector((store: StoreModel) => store.auth.token)
  return isAccess ? <Component/> : <Navigate to="/login" replace />
}