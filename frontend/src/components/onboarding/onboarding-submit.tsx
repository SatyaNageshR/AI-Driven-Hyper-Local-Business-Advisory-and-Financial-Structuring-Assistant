import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@/components/auth/auth-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import LanguageSwitcher from '@/components/language/language-switcher';
import { postToBackend } from '@/services/api';
import { useNavigate } from 'react-router-dom';

type FormField = {
  name: string;
  type: 'text' | 'number' | 'select' | 'textarea';
  placeholder?: string;
  required?: boolean;
  options?: { value: string; label: string }[];
  rows?: number;
};

const steps: FormField[][] = [
  // Step 1: User Profile
  [
    { name: 'name', type: 'text', placeholder: 'Enter your name', required: true },
    { name: 'age', type: 'number', placeholder: 'Enter your age', required: true },
    { name: 'state', type: 'select', placeholder: 'Select state', required: true, options: [
      { value: 'Telangana', label: 'Telangana' },
      { value: 'Andhra Pradesh', label: 'Andhra Pradesh' },
      { value: 'Karnataka', label: 'Karnataka' },
      { value: 'Tamil Nadu', label: 'Tamil Nadu' },
      { value: 'Maharashtra', label: 'Maharashtra' },
    ]},
    { name: 'district', type: 'text', placeholder: 'Enter district', required: true },
    { name: 'village', type: 'text', placeholder: 'Enter village/town', required: true },
    { name: 'pincode', type: 'text', placeholder: 'Enter pincode', required: true },
  ],
  // Step 2: Business Category
  [
    { name: 'businessCategory', type: 'select', placeholder: 'Select category', required: true, options: [
      { value: 'Agriculture and allied activities', label: 'Agriculture and allied activities' },
      { value: 'Food processing and food services', label: 'Food processing and food services' },
      { value: 'Retail and small shops', label: 'Retail and small shops' },
      { value: 'Tailoring, handicrafts and local manufacturing', label: 'Tailoring, handicrafts and local manufacturing' },
      { value: 'Repair and maintenance services', label: 'Repair and maintenance services' },
      { value: 'Digital and other local services', label: 'Digital and other local services' },
      { value: 'Livestock and dairy-related activities', label: 'Livestock and dairy-related activities' },
      { value: 'Help me choose', label: 'Help me choose' },
    ]},
    { name: 'businessIdea', type: 'textarea', placeholder: 'Describe your business idea', required: true, rows: 3 },
    { name: 'businessExperience', type: 'select', placeholder: 'Select experience', required: true, options: [
      { value: 'No experience', label: 'No experience' },
      { value: 'Less than 1 year', label: 'Less than 1 year' },
      { value: '1-3 years', label: '1-3 years' },
      { value: 'More than 3 years', label: 'More than 3 years' },
    ]},
    { name: 'relevantSkills', type: 'textarea', placeholder: 'List your relevant skills', rows: 3 },
  ],
  // Step 3: Financial Details
  [
    { name: 'availableInvestment', type: 'number', placeholder: 'Enter amount', required: true },
    { name: 'personalContribution', type: 'number', placeholder: 'Enter amount', required: true },
    { name: 'workingCapital', type: 'number', placeholder: 'Enter amount' },
    { name: 'businessDuration', type: 'select', placeholder: 'Select duration', required: true, options: [
      { value: 'Less than 1 year', label: 'Less than 1 year' },
      { value: '1-3 years', label: '1-3 years' },
      { value: '3-5 years', label: '3-5 years' },
      { value: 'More than 5 years', label: 'More than 5 years' },
    ]},
  ],
  // Step 4: Challenges
  [
    { name: 'mainChallenges', type: 'textarea', placeholder: 'Describe main challenges', rows: 3 },
    { name: 'operatingLocation', type: 'text', placeholder: 'Where will business operate?' },
  ],
];

export const useOnboardingSubmit = () => {
  const { t } = useTranslation();
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string>('');

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const validateStep = (step: number): boolean => {
    const stepFields = steps[step - 1] || [];
    let isValid = true;
    
    stepFields.forEach(field => {
      if (field.required && (!formData[field.name] || formData[field.name].trim() === '')) {
        isValid = false;
      }
    });
    
    return isValid;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep(prev => prev + 1);
    }
  };

  const handleSubmit = async () => {
    if (!validateStep(step)) {
      setError(t('pleaseCompleteStep') || 'Please complete the current step');
      return;
    }
    
    setSubmitting(true);
    setError('');
    
    try {
      // Prepare the data to send to backend
      const profileData = {
        name: formData.name || '',
        age_group: formData.age || 'Adult',
        state: formData.state || 'Telangana',
        district: formData.district || '',
        mandal_block: '', // Will be empty or fetched later
        village_town: formData.village || '',
        pincode: formData.pincode || '',
        preferred_language: t('locale') === 'te' ? 'te' : t('locale') === 'hi' ? 'hi' : 'en',
        consent_status: 'granted',
        business_status: 'New',
        business_category: formData.businessCategory || 'Help me choose',
        business_idea: formData.businessIdea || '',
        business_experience: formData.businessExperience || 'No experience',
        relevant_skills: formData.relevantSkills || '',
        available_shop_or_land: 'Available',
        business_operating_location: formData.operatingLocation || '',
        products_or_services: '',
        business_duration: formData.businessDuration || '3-5 years',
        main_business_challenges: formData.mainChallenges || '',
        available_investment: parseFloat(formData.availableInvestment) || 0,
        personal_contribution: parseFloat(formData.personalContribution) || 0,
        working_capital: parseFloat(formData.workingCapital) || 0,
        data_source: 'user_provided',
        data_quality: 'Medium',
        data_completeness_score: 50.0,
      };
      
      // Send to backend - create user profile
      const response = await postToBackend('/users/profile', profileData);
      
      if (response.success && response.data?.user_id) {
        // Create business profile
        const businessResponse = await postToBackend('/business/profiles/', {
          user_id: response.data.user_id,
          business_status: 'New',
          business_category: formData.businessCategory || 'Help me choose',
          business_idea: formData.businessIdea || '',
          business_experience: formData.businessExperience || 'No experience',
          relevant_skills: formData.relevantSkills || '',
          available_shop_or_land: 'Available',
          business_operating_location: formData.operatingLocation || '',
          products_or_services: '',
          business_duration: formData.businessDuration || '3-5 years',
          main_business_challenges: formData.mainChallenges || '',
          available_investment: parseFloat(formData.availableInvestment) || 0,
          personal_contribution: parseFloat(formData.personalContribution) || 0,
          working_capital: parseFloat(formData.workingCapital) || 0,
        });
        
        if (businessResponse.success && businessResponse.data?.profile_id) {
          // Calculate financial plan
          const financialResponse = await postToBackend('/financial/calculate', {
            business_profile_id: businessResponse.data.profile_id
          });
          
          // Generate recommendation
          const recommendationResponse = await postToBackend('/recommendation/generate', {
            business_profile_id: businessResponse.data.profile_id
          });
          
          // Save onboarding progress
          localStorage.setItem('onboarding_progress', JSON.stringify({
            currentStep: 4,
            formData,
            completedSteps: [1, 2, 3, 4],
            timestamp: new Date().toISOString(),
          }));
          
          // Log in the user
          login({
            id: response.data.user_id,
            name: formData.name || 'User',
            business_profile_id: businessResponse.data.profile_id,
            hasCompletedOnboarding: true,
          });
          
          setSuccess(true);
          navigate('/dashboard');
        } else {
          throw new Error(businessResponse.message || 'Error creating business profile');
        }
      } else {
        throw new Error(response.message || 'Error creating user profile');
      }
    } catch (err: any) {
      console.error('Submit error:', err);
      setError(err.message || 'Failed to submit onboarding form');
      setSubmitting(false);
    }
  };

  return {
    step,
    formData,
    setFormData,
    handleInputChange,
    handleNext,
    handleSubmit,
    submitting,
    success,
    error,
    steps,
    t,
  };
};

export default useOnboardingSubmit;
