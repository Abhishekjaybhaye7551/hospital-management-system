import { useSelector, useDispatch } from 'react-redux'
import { setUser, setToken, logout } from '../store/slices/authSlice'

export const useAuth = () => {
  const dispatch = useDispatch()
  const { user, token } = useSelector((state) => state.auth)

  const login = (userData, authToken) => {
    dispatch(setUser(userData))
    dispatch(setToken(authToken))
  }

  const logoutUser = () => {
    dispatch(logout())
  }

  return {
    user,
    token,
    isAuthenticated: !!token,
    login,
    logout: logoutUser,
  }
}
