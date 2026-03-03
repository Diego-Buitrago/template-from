import { ReactNode, FC, useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

interface PublicRouteProps {
    children: ReactNode;
}

export const PublicRoute: FC<PublicRouteProps> = ({ children  }) => {  
    const { isLoggedIn } = useContext(AuthContext);

    return isLoggedIn ? <Navigate to="/auth/users" /> : children;
  
}
