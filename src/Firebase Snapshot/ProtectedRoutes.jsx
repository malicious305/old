import { useAuthState } from 'react-firebase-hooks/auth';
import { auth } from '../firebase/config';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
    const [user, loading] = useAuthState(auth);

    if (loading) return <div>Loading...</div>; // Čekaš ovde, centralizovano
    
    if (!user) {
        return <Navigate to="/" />; // Ako nema usera, šalji ga na login
    }

    return children; // Ako ima usera, pusti ga unutra
};

export default ProtectedRoute;