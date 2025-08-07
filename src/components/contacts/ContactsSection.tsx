import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ContactForm } from './ContactForm';
import ContactCard from './ContactCard'; // Fixed import
import { contactAPI } from '@/services/api';
import { Contact } from '@/types';
import { useToast } from '@/hooks/use-toast';
import { Plus, Search, Users } from 'lucide-react';

export const ContactsSection = () => {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [searchName, setSearchName] = useState('');
  const [searchEmail, setSearchEmail] = useState('');
  const [searchPhone, setSearchPhone] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingContact, setEditingContact] = useState<Contact | null>(null);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

 const loadContacts = async () => {
  try {
    setLoading(true);
    const data = await contactAPI.getContacts({
      name: searchName,
      email: searchEmail,
      phone: searchPhone
    });
    
    // Add this log to see what the API returns
    console.log("API Response:", data);
    
    setContacts(data);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to load contacts';
    toast({
      title: "Error",
      description: message,
      variant: "destructive",
    });
  } finally {
    setLoading(false);
  }
};

  useEffect(() => {
    loadContacts();
  }, [searchName, searchEmail, searchPhone]);



  const handleCreateContact = async (contactData: Omit<Contact, 'id'>) => {
    try {
      await contactAPI.createContact(contactData);
      setShowForm(false);
      loadContacts();
      toast({
        title: "Success",
        description: "Contact created successfully",
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to create contact';
      toast({
        title: "Error",
        description: message,
        variant: "destructive",
      });
    }
  };

  const handleUpdateContact = async (contactData: Omit<Contact, 'id'>) => {
    if (!editingContact?.id) return;
    
    try {
      await contactAPI.updateContact(editingContact.id, contactData);
      setEditingContact(null);
      loadContacts();
      toast({
        title: "Success",
        description: "Contact updated successfully",
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to update contact';
      toast({
        title: "Error",
        description: message,
        variant: "destructive",
      });
    }
  };

  const handleDeleteContact = async (id: string) => {
    try {
      await contactAPI.deleteContact(id);
      loadContacts();
      toast({
        title: "Success",
        description: "Contact deleted successfully",
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to delete contact';
      toast({
        title: "Error",
        description: message,
        variant: "destructive",
      });
    }
  };

  const handleEdit = (contact: Contact) => {
    setEditingContact(contact);
    setShowForm(true);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingContact(null);
  };

  if (showForm) {
    return (
      <ContactForm
        contact={editingContact || undefined}
        onSubmit={editingContact ? handleUpdateContact : handleCreateContact}
        onCancel={handleCancel}
        isEditing={!!editingContact}
      />
    );
  }

  return (
    <div className="space-y-6">
      <Card className="bg-gradient-to-br from-card to-secondary/20 border-border/50 shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span className="flex items-center gap-2">
              <Users className="h-6 w-6 text-assistant-blue" />
              Contacts Management
            </span>
            <Button
              onClick={() => setShowForm(true)}
              className="bg-gradient-to-r from-assistant-green to-assistant-green-light hover:from-assistant-green-light hover:to-assistant-green transition-all duration-300 shadow-button"
            >
              <Plus className="mr-2 h-4 w-4" />
              Add Contact
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search by name..."
                value={searchName}
                onChange={(e) => setSearchName(e.target.value)}
                className="pl-10 transition-all duration-200 focus:ring-2 focus:ring-assistant-blue/50"
              />
            </div>
            <div>
              <Input
                placeholder="Search by email..."
                value={searchEmail}
                onChange={(e) => setSearchEmail(e.target.value)}
                className="transition-all duration-200 focus:ring-2 focus:ring-assistant-blue/50"
              />
            </div>
            <div>
              <Input
                placeholder="Search by phone..."
                value={searchPhone}
                onChange={(e) => setSearchPhone(e.target.value)}
                className="transition-all duration-200 focus:ring-2 focus:ring-assistant-blue/50"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {loading ? (
        <div className="text-center py-8">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-assistant-blue"></div>
          <p className="mt-2 text-muted-foreground">Loading contacts...</p>
        </div>
      ) : contacts.length === 0 ? (
        <Card className="bg-gradient-to-br from-card to-secondary/20 border-border/50 shadow-card">
          <CardContent className="py-12 text-center">
            <Users className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium text-foreground mb-2">
              {(searchName || searchEmail || searchPhone) ? 'No contacts found' : 'No contacts yet'}
            </h3>
            <p className="text-muted-foreground mb-4">
              {(searchName || searchEmail || searchPhone) ? 'Try adjusting your search terms.' : 'Get started by adding your first contact.'}
            </p>
            {!(searchName || searchEmail || searchPhone) && (
              <Button
                onClick={() => setShowForm(true)}
                className="bg-gradient-to-r from-assistant-green to-assistant-green-light hover:from-assistant-green-light hover:to-assistant-green transition-all duration-300 shadow-button"
              >
                <Plus className="mr-2 h-4 w-4" />
                Add Your First Contact
              </Button>
            )}
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {contacts.map((contact) => (
            <ContactCard
              key={contact.id}
              contact={contact}
              onEdit={handleEdit}
              onDelete={handleDeleteContact}
            />
          ))}
        </div>
      )}
    </div>
  );
};