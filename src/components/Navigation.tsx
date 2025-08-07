import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Contact, Calendar, Bell } from 'lucide-react';

interface NavigationProps {
  activeSection: 'contacts' | 'meetings' | 'reminders';
  onSectionChange: (section: 'contacts' | 'meetings' | 'reminders') => void;
}

export const Navigation = ({ activeSection, onSectionChange }: NavigationProps) => {
  return (
    <Card className="p-6 bg-gradient-to-br from-card to-secondary/20 border-border/50 shadow-card">
      <h1 className="text-3xl font-bold text-center mb-8 bg-gradient-to-r from-assistant-blue to-assistant-green bg-clip-text text-transparent">
        Personal Assistant
      </h1>
      
      <nav className="space-y-4">
        <Button
          onClick={() => onSectionChange('reminders')}
          variant={activeSection === 'reminders' ? 'default' : 'outline'}
          className="w-full h-14 text-lg font-medium transition-all duration-300 hover:scale-105"
          size="lg"
        >
          <Bell className="mr-3 h-5 w-5" />
          Today's Reminders
        </Button>
        
        <Button
          onClick={() => onSectionChange('contacts')}
          variant={activeSection === 'contacts' ? 'default' : 'outline'}
          className="w-full h-14 text-lg font-medium transition-all duration-300 hover:scale-105"
          size="lg"
        >
          <Contact className="mr-3 h-5 w-5" />
          Contact Details
        </Button>
        
        <Button
          onClick={() => onSectionChange('meetings')}
          variant={activeSection === 'meetings' ? 'default' : 'outline'}
          className="w-full h-14 text-lg font-medium transition-all duration-300 hover:scale-105"
          size="lg"
        >
          <Calendar className="mr-3 h-5 w-5" />
          Meetings & Appointments
        </Button>
      </nav>
    </Card>
  );
};