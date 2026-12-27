import React, { useState, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import LanguageSwitcher from '@/components/language/language-switcher';

type FieldType = 'text' | 'number' | 'select' | 'textarea';

interface SelectOption {
  value: string;
  label: string;
}

interface FormField {
  name: string;
  label: string;
  type: FieldType;
  placeholder?: string;
  required?: boolean;
  options?: SelectOption[];
  rows?: number;
  helpText?: string;
}

const steps: FormField[][] = [
  // Step 1: User Profile
  [
    { name: 'name', label: 'Name', type: 'text', placeholder: 'Enter your name', required: true },
    { name: 'age', label: 'Age', type: 'number', placeholder: 'Enter your age', required: true },
    { name: 'state', label: 'State', type: 'select', placeholder: 'Select state', required: true, options: [
      { value: 'Telangana', label: 'Telangana' },
      { value: 'Andhra Pradesh', label: 'Andhra Pradesh' },
      { value: 'Karnataka', label: 'Karnataka' },
      { value: 'Tamil Nadu', label: 'Tamil Nadu' },
      { value: 'Maharashtra', label: 'Maharashtra' },
    ]},
    { name: 'district', label: 'District', type: 'text', placeholder: 'Enter district', required: true },
    { name: 'village', label: 'Village/Town', type: 'text', placeholder: 'Enter village/town', required: true },
    { name: 'pincode', label: 'Pincode', type: 'text', placeholder: 'Enter pincode', required: true },
  ],
  // Step 2: Business Category
  [
    { name: 'businessCategory', label: 'Business Category', type: 'select', placeholder: 'Select category', required: true, options: [
      { value: 'Agriculture and allied activities', label: 'Agriculture and allied activities' },
      { value: 'Food processing and food services', label: 'Food processing and food services' },
      { value: 'Retail and small shops', label: 'Retail and small shops' },
      { value: 'Tailoring, handicrafts and local manufacturing', label: 'Tailoring, handicrafts and local manufacturing' },
      { value: 'Repair and maintenance services', label: 'Repair and maintenance services' },
      { value: 'Digital and other local services', label: 'Digital and other local services' },
      { value: 'Livestock and dairy-related activities', label: 'Livestock and dairy-related activities' },
      { value: 'Help me choose', label: 'Help me choose' },
    ]},
    { name: 'businessIdea', label: 'Business Idea', type: 'textarea', placeholder: 'Describe your business idea', required: true, rows: 3 },
    { name: 'businessExperience', label: 'Business Experience', type: 'select', placeholder: 'Select experience level', required: true, options: [
      { value: 'No experience', label: 'No experience' },
      { value: 'Less than 1 year', label: 'Less than 1 year' },
      { value: '1-3 years', label: '1-3 years' },
      { value: 'More than 3 years', label: 'More than 3 years' },
    ]},
    { name: 'relevantSkills', label: 'Relevant Skills', type: 'textarea', placeholder: 'List your relevant skills', rows: 3 },
  ],
  // Step 3: Financial Details
  [
    { name: 'availableInvestment', label: 'Available Investment (₹)', type: 'number', placeholder: 'Enter amount', required: true },
    { name: 'personalContribution', label: 'Personal Contribution (₹)', type: 'number', placeholder: 'Enter amount', required: true },
    { name: 'workingCapital', label: 'Working Capital (₹)', type: 'number', placeholder: 'Enter amount' },
    { name: 'businessDuration', label: 'Business Duration', type: 'select', placeholder: 'Select duration', required: true, options: [
      { value: 'Less than 1 year', label: 'Less than 1 year' },
      { value: '1-3 years', label: '1-3 years' },
      { value: '3-5 years', label: '3-5 years' },
      { value: 'More than 5 years', label: 'More than 5 years' },
    ]},
  ],
  // Step 4: Challenges
  [
    { name: 'mainChallenges', label: 'Main Business Challenges', type: 'textarea', placeholder: 'Describe main challenges', rows: 3 },
    { name: 'operatingLocation', label: 'Operating Location', type: 'text', placeholder: 'Where will business operate?' },
  ],
];

export const OnboardingForm: React.FC = () => {
  const { t } = useTranslation();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [stepCompleted, setStepCompleted] = useState<Set<number>>(new Set());
  const inputsRef = useRef<Map<string, HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>>(new Map());

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (inputsRef.current.has(name)) {
      inputsRef.current.get(name)?.focus();
    }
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
    if (validateStep(currentStep)) {
      setCurrentStep(prev => prev + 1);
      setStepCompleted(prev => {
        const newSet = new Set(prev);
        newSet.add(currentStep);
        return newSet;
      });
    }
  };

  const handlePrev = () => {
    setCurrentStep(prev => Math.max(1, prev - 1));
  };

  // Save progress to localStorage
  const saveProgress = () => {
    const progress = {
      currentStep,
      formData,
      completedSteps: Array.from(stepCompleted),
      timestamp: new Date().toISOString(),
    };
    localStorage.setItem('onboarding_progress', JSON.stringify(progress));
  };

  // Load progress from localStorage
  const loadProgress = () => {
    const saved = localStorage.getItem('onboarding_progress');
    if (saved) {
      const progress = JSON.parse(saved);
      if (progress.currentStep !== undefined) setCurrentStep(progress.currentStep);
      if (progress.formData) setFormData(progress.formData);
      if (progress.completedSteps) setStepCompleted(new Set(progress.completedSteps));
    }
  };

  // Check if onboarding is complete
  const isComplete = currentStep > steps.length;

  loadProgress();

  return (
    <div className="min-h-screen bg-background p-4 flex flex-col">
      <LanguageSwitcher />
      
      <header className="mb-6">
        <h1 className="text-2xl font-bold">{t('onboarding')}</h1>
        <p className="text-muted-foreground">{t('welcome')}</p>
      </header>
      
      {isComplete ? (
        <div>
          <h2 className="text-xl font-bold mb-4">{t('congratulations')}</h2>
          <p>{t('onboardingComplete')}</p>
          <Button onClick={() => setCurrentStep(1)}>{t('restart')}</Button>
        </div>
      ) : (
        <Card>
          {/* Step indicator */}
          <div className="mb-4 flex flex-col sm:flex-row gap-2">
            {steps.map((stepFields, index) => (
              <div
                key={index}
                className={[
                  'flex-1',
                  'rounded-md h-2',
                  currentStep > index + 1 ? 'bg-primary' : currentStep === index + 1 ? 'bg-primary' : 'bg-muted',
                  'transition-colors',
                ].join(' ')}
              ></div>
            ))}
          </div>
          
          {/* Current step */}
          <h2 className="mb-4 text-lg font-medium">{t('step') || 'Step'}</h2>
          
          {/* Progress step display */}
          <div className="mb-4 flex items-center justify-between text-sm text-muted-foreground">
            <span>{t('step')} {currentStep} of {steps.length}</span>
            <span>{'of ' + steps.length}</span>
          </div>
          
          {/* Form fields */}
          <form className="space-y-4">
            {steps[currentStep - 1]?.map((field, fieldIndex) => (
              <div
                key={fieldIndex}
                className="group"
              >
                <label 
                  className="block text-sm font-medium mb-1.5"
                  htmlFor={`field-${field.name}`}
                >
                  {field.label}{field.required ? ' *' : ''}
                </label>
                
                <div className="relative">
                  {field.type === 'select' && field.options ? (
                    <select
                      id={`field-${field.name}`}
                      name={field.name}
                      value={formData[field.name] || ''}
                      onChange={handleInputChange}
                      className="mt-1 block w-full rounded-md border-input bg-background px-3 py-2 text-sm placeholder-muted-foreground focus:ring-2 focus:ring-ring focus:ring-offset-2"
                      required={field.required}
                    >
                      <option value="" disabled>{t('select') || 'Select'}</option>
                      {field.options.map((option: SelectOption) => (
                        <option key={option.value} value={option.value}>
                          {option.label || option.value}
                        </option>
                      ))}
                    </select>
                  ) : field.type === 'textarea' ? (
                    <textarea
                      id={`field-${field.name}`}
                      name={field.name}
                      value={formData[field.name] || ''}
                      onChange={handleInputChange}
                      className="mt-1 block w-full rounded-md border-input bg-background px-3 py-2 text-sm placeholder-muted-foreground resize-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                      rows={field.rows || 3}
                      required={field.required}
                    >{formData[field.name] || ''}</textarea>
                  ) : (
                    <input
                      id={`field-${field.name}`}
                      name={field.name}
                      type={field.type}
                      value={formData[field.name] || ''}
                      onChange={handleInputChange}
                      className="mt-1 block w-full rounded-md border-input bg-background px-3 py-2 text-sm placeholder-muted-foreground focus:ring-2 focus:ring-ring focus:ring-offset-2"
                      placeholder={field.placeholder}
                      required={field.required}
                    />
                  )}
                  
                  {field.helpText && (
                    <p className="mt-1 text-xs text-muted-foreground">{field.helpText}</p>
                  )}
                </div>
              </div>
            ))}
          </form>
          
          {/* Navigation buttons */}
          <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-end">
            {currentStep > 1 && (
              <Button 
                variant="secondary" 
                onClick={handlePrev}
              >
                {t('back') || 'Back'}
              </Button>
            )}
            <Button 
              variant="primary" 
              onClick={handleNext}
              disabled={currentStep === steps.length}
            >
              {currentStep === steps.length ? t('finish') || 'Finish' : t('next') || 'Next'}
            </Button>
          </div>
        </Card>
      )}
    </div>
  );
};

export default OnboardingForm;
