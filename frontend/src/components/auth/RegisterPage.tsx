import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@/components/auth/auth-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import LanguageSwitcher from '@/components/language/language-switcher';

type FormData = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
};

const RegisterPage: React.FC = () => {
  const { t } = useTranslation();
  const { login } = useAuth();
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [error, setError] = useState<string>('');
  const [step, setStep] = useState<number>(1);

  const steps = [
    'nameEmailStep',
    'passwordStep',
  ];

  const validateStep = (step: number): boolean => {
    let isValid = true;
    
    if (step === 1) {
      if (!formData.name.trim()) isValid = false;
      if (!formData.email.trim()) isValid = false;
      if (!/\S+@\S+\.\S+/.test(formData.email)) isValid = false;
    } else if (step === 2) {
      if (!formData.password.trim()) isValid = false;
      if (formData.password.length < 6) isValid = false;
      if (formData.password !== formData.confirmPassword) isValid = false;
    }
    
    return isValid;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    setStep(prev => Math.max(1, prev - 1));
  };

  const handleRegister = () => {
    if (validateStep(step)) {
      setError('');
      login({
        name: formData.name,
        email: formData.email,
        isAuthenticated: true,
      });
    }
  };

  return (
    <div className="min-h-screen bg-background p-4 flex flex-col items-center justify-center">
      <LanguageSwitcher />
      <Card className="w-full max-w-md p-8">
        <h2 className="text-2xl font-bold mb-6 text-center">{t('register') || 'Register'}</h2>
        
        {error && (
          <div className="mb-4 p-3 rounded bg-error/10 text-error text-sm">
            {error}
          </div>
        )}
        
        <form>
          {/* Step 1: Name and Email */}
          {step === 1 && (
            <div className="mb-6">
              <h3 className="text-sm font-medium text-muted-foreground mb-3">
                {t('accountDetails') || 'Account Details'}
              </h3>
              <Input
                type="text"
                placeholder={t('fullName') || 'Full Name'}
                value={formData.name}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                required
              />
              <Input
                type="email"
                placeholder={t('emailAddress') || 'Email Address'}
                value={formData.email}
                onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                required
              />
            </div>
          )}
          
          {/* Step 2: Password */}
          {step === 2 && (
            <div className="mb-6">
              <h3 className="text-sm font-medium text-muted-foreground mb-3">
                {t('createPassword') || 'Create Password'}
              </h3>
              <Input
                type="password"
                placeholder={t('newPassword') || 'New Password'}
                value={formData.password}
                onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))}
                required
                minLength={6}
              />
              <Input
                type="password"
                placeholder={t('confirmPassword') || 'Confirm Password'}
                value={formData.confirmPassword}
                onChange={(e) => setFormData(prev => ({ ...prev, confirmPassword: e.target.value }))}
                required
              />
              {t('passwordMustBeAtLeast') || 'Password must be at least 6 characters'}
            </div>
          )}
          
          {/* Navigation buttons */}
          <div className="flex justify-between mt-6">
            {step > 1 && (
              <Button variant="secondary" onClick={handlePrev}>
                {t('back') || 'Back'}
              </Button>
            )}
            {step < 2 ? (
              <Button variant="primary" onClick={handleNext}>
                {t('next') || 'Next'}
              </Button>
            ) : (
              <Button variant="primary" onClick={handleRegister}>
                {t('createAccount') || 'Create Account'}
              </Button>
            )}
          </div>
        </form>
      </Card>
    </div>
  );
};

export default RegisterPage;
