import React from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@/components/auth/auth-context';
import { Card, Button, Badge } from '@/components/ui';
import LanguageSwitcher from '@/components/language/language-switcher';
import { fetchFromBackend } from '@/services/api';

interface Scheme {
  id: number;
  name: string;
  implementing_agency: string;
  eligible_business_activities: string;
  financial_assistance_type: string;
  contribution_requirements: string;
  official_reference: string;
  official_website: string;
  eligibility_conditions: string;
}

const SchemesList: React.FC = () => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const [schemes, setSchemes] = useState<Scheme[]>([]);
  const [filteredSchemes, setFilteredSchemes] = useState<Scheme[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>('');

  // Fetch all schemes
  useEffect(() => {
    const loadSchemes = async () => {
      try {
        const data = await fetchFromBackend('/schemes', 'GET');
        setSchemes(data.data || []);
        setFilteredSchemes(data.data || []);
        setLoading(false);
      } catch (err) {
        setError('Error loading schemes');
        setLoading(false);
      }
    };

    loadSchemes();
  }, []);

  // Pre-defined category options
  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'Agriculture and allied activities', label: 'Agriculture and allied activities' },
    { value: 'Food processing and food services', label: 'Food processing and food services' },
    { value: 'Retail and small shops', label: 'Retail and small shops' },
    { value: 'Tailoring, handicrafts and local manufacturing', label: 'Tailoring, handicrafts and local manufacturing' },
    { value: 'Repair and maintenance services', label: 'Repair and maintenance services' },
    { value: 'Digital and other local services', label: 'Digital and other local services' },
    { value: 'Livestock and dairy-related activities', label: 'Livestock and dairy-related activities' },
    { value: 'Help me choose', label: 'Help me choose' },
  ];

  // Filter schemes based on search and category
  const filtered = schemes.filter((scheme) => {
    const searchLower = searchQuery.toLowerCase();
    const searchMatches = scheme.name.toLowerCase().includes(searchLower) ||
      scheme.eligible_business_activities.toLowerCase().includes(searchLower);
    const categoryMatches = selectedCategory === 'all' ||
      scheme.eligible_business_activities.includes(selectedCategory);
    return searchMatches && categoryMatches;
  });

  return (
    <div className="min-h-screen bg-background p-4 flex flex-col">
      <LanguageSwitcher />
      
      <header className="mb-6">
        <h1 className="text-2xl font-bold">Government Schemes</h1>
        <p className="text-muted-foreground">Schemes available for your business category</p>
      </header>
      
      <div className="mb-4">
        <div className="flex gap-2 mb-3">
          <input
            type="text"
            placeholder="Search schemes..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="rounded-md border-input bg-background px-3 py-2 text-sm focus:ring-2 focus:ring-ring focus:ring-offset-2 w-64"
          />
          <select
            value={selectedCategory}
            onChange={e => setSelectedCategory(e.target.value)}
            className="rounded-md border-input bg-background px-3 py-2 text-sm focus:ring-2 focus:ring-ring focus:ring-offset-2"
          >
            {categories.map((cat) => (
              <option key={cat.value} value={cat.value}>
                {cat.label}
              </option>
            ))}
          </select>
        </div>
        
        {error && <p className="text-xs text-error">{error}</p>}
      </div>
      
      {loading && (
        <div className="flex-1 items-center justify-center">
          <p>Loading...</p>
        </div>
      )}
      
      {!loading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.length === 0 && (
            <div className="col-span-full text-center py-8 text-muted-foreground">
              No schemes found matching your criteria
            </div>
          )}
          
          {filtered.length > 0 && filtered.map((scheme) => (
            <Card key={scheme.id} className="p-4 hover:bg-card/5 transition-colors">
              <h3 className="font-medium">{scheme.name}</h3>
              <p className="text-caption text-muted-foreground">
                For business type: {scheme.eligible_business_activities}
              </p>
              <Badge variant="secondary" size="small">
                Assistance: {scheme.financial_assistance_type}
              </Badge>
              <p className="text-caption text-muted-foreground">
                Eligibility: {scheme.eligibility_conditions}
              </p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => window.open(scheme.official_website || '#', '_blank')}
                className="text-sm"
              >
                Official Website
              </Button>
            </Card>
          ))}
          
          {schemes.length > 0 && !filtered.length && (
            <div className="col-span-full text-center py-8 text-muted-foreground">
              No schemes match the selected filter. Showing all schemes.
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SchemesList;
