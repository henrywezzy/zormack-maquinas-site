import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAdminAuth } from '@/contexts/AdminAuthContext';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { user, isAdmin, isLoading, isCheckingAdmin, checkAdmin } = useAdminAuth();
  const [hasCheckedAdmin, setHasCheckedAdmin] = useState(false);

  useEffect(() => {
    const verify = async () => {
      if (!isLoading && user) {
        await checkAdmin();
        setHasCheckedAdmin(true);
      } else if (!isLoading && !user) {
        setHasCheckedAdmin(true);
      }
    };
    
    verify();
  }, [isLoading, user, checkAdmin]);

  // Show loading while initial auth is loading or admin check is in progress
  if (isLoading || isCheckingAdmin || (!hasCheckedAdmin && user)) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  // Redirect to login if not authenticated
  if (!user) {
    return <Navigate to="/admin" replace />;
  }

  // Show access denied only after admin check is complete and user is not admin
  if (hasCheckedAdmin && !isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-2">Acesso Negado</h1>
          <p className="text-muted-foreground">Você não tem permissão para acessar esta área.</p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};

export default ProtectedRoute;
