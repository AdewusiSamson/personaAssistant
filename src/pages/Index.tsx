import { useState } from 'react';
import { Navigation } from '@/components/Navigation';
import { ContactsSection } from '@/components/contacts/ContactsSection';
import { MeetingsSection } from '@/components/meetings/MeetingsSection';
import { RemindersSection } from '@/components/reminders/RemindersSection';

type Section = 'contacts' | 'meetings' | 'reminders';

const Index = () => {
  const [activeSection, setActiveSection] = useState<Section>('reminders');

  const renderActiveSection = () => {
    switch (activeSection) {
      case 'contacts':
        return <ContactsSection />;
      case 'meetings':
        return <MeetingsSection />;
      case 'reminders':
        return <RemindersSection />;
      default:
        return <RemindersSection />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-6 gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-2">
            <div className="sticky top-8">
              <Navigation
                activeSection={activeSection}
                onSectionChange={setActiveSection}
              />
            </div>
          </div>
          
          {/* Main Content */}
          <div className="lg:col-span-4">
            {renderActiveSection()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
