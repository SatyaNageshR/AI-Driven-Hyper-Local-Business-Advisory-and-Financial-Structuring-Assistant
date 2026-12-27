import React from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@/components/auth/auth-context';
import { Card, Button } from '@/components/ui';
import LanguageSwitcher from '@/components/language/language-switcher';

const UserManagement: React.FC = () => {
  const { t } = useTranslation();
  const { user } = useAuth();
  
  // In a full implementation, this would fetch all users from the backend
  const sampleUsers = [
    { id: 1, name: 'Rajesh Kumar', state: 'Telangana', progress: 4, role: 'user' },
    { id: 2, name: 'Priya Sharma', state: 'Andhra Pradesh', progress: 2, role: 'user' },
    { id: 3, name: 'Anil Reddy', state: 'Karnataka', progress: 1, role: 'user' },
  ];

  return (
    <div className="min-h-screen bg-background p-4 flex flex-col">
      <LanguageSwitcher />
      
      <header className="mb-6">
        <h1 className="text-2xl font-bold">{t('userManagement') || 'User Management'}</h1>
        <p className="text-muted-foreground">{t('manageUsers') || 'Manage users and their progress'}</p>
      </header>
      
      {!user?.role || user.role !== 'admin' && (
        <div className="alert alert-info">
          {t('adminAccess') || 'Admin access required'}
        </div>
      )}
      
      {user?.role === 'admin' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {sampleUsers.map((u) => (
            <Card key={u.id} className="p-4 hover:bg-card/5 transition-colors">
              <h3 className="font-medium">{u.name}</h3>
              <p className="text-sm text-muted-foreground">
                {t('state') || 'State':} {u.state}
              </p>
              <p className="text-sm text-muted-foreground">
                {t('onboardingProgress') || 'Onboarding Progress':} {u.progress}/{t('totalSteps') || '4'}
              </p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {}}
                className="mt-2 w-full text-sm"
              >
                {t('viewDetails') || 'View Details'}
              </Button>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default UserManagement;
