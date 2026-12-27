import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@/components/auth/auth-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import LanguageSwitcher from '@/components/language/language-switcher';

const LoginPage: React.FC = () => {
  const { t } = useTranslation();
  const { login, isAuthenticated } = useAuth();
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [error, setError] = useState<string>('');

  const handleLogin = async () => {
    // In a real app, this would call the backend auth API
    // For now, simulate authentication
    if (email && password) {
      // Simulate API call
      setError('');
      login({ email, name: 'User', completedOnboarding: false });
    } else {
      setError(t('pleaseFillCredentials') || 'Please fill in all fields');
    }
  };

  return (
    <div className="min-h-screen bg-background p-4 flex flex-col items-center justify-center">
      <LanguageSwitcher />
      <Card className="w-full max-w-md p-8">
        <h2 className="text-2xl font-bold mb-6 text-center">{t('login') || 'Login'}</h2>
        
        {error && (
          <div className="mb-4 p-3 rounded bg-error/10 text-error text-sm">
            {error}
          </div>
        )}
        
        <form className="space-y-4">
          <Input
            type="email"
            placeholder={t('email') || 'Email'}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <Input
            type="password"
            placeholder={t('password') || 'Password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <Button
            type="submit"
            onClick={handleLogin}
            disabled={isAuthenticated}
          >
            {t('signIn') || 'Sign In'}
          </Button>
          
          <div className="mt-4 text-center text-sm text-muted-foreground">
            {t('orContinue') || 'Or continue with'}
            <Button variant="outline" size="sm" onClick={() => {}}>
              {t('guest') || 'Guest'}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};

export default LoginPage;
