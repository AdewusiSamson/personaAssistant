import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Contact } from '@/types';
import { Edit, Trash2, Mail, Phone, MapPin, User } from 'lucide-react';

interface ContactCardProps {
  contact: Contact;
  onEdit: (contact: Contact) => void;
  onDelete: (id: string) => void;
}

// Use a default export with proper props destructuring
export default function ContactCard({ contact, onEdit, onDelete }: ContactCardProps) {
  // Add null checks for all contact properties
  const name = contact?.name || 'No name';
  const email = contact?.email || 'No email';
  const phone = contact?.phone || 'No phone';
  const address = contact?.address || 'No address';

  return (
    <Card className="bg-gradient-to-br from-card to-secondary/20 border-border/50 shadow-card hover:shadow-elegant transition-all duration-300 hover:scale-[1.02] group">
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-full bg-gradient-to-br from-assistant-blue to-assistant-blue-light flex items-center justify-center text-white shadow-button">
              <User className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground group-hover:text-assistant-blue transition-colors duration-200">
                {name}
              </h3>
            </div>
          </div>
          
          <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <Button
              size="sm"
              variant="outline"
              onClick={() => onEdit(contact)}
              className="h-8 w-8 p-0 hover:bg-assistant-blue/10 hover:border-assistant-blue/50"
            >
              <Edit className="h-4 w-4 text-assistant-blue" />
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => contact.id && onDelete(contact.id)}
              className="h-8 w-8 p-0 hover:bg-destructive/10 hover:border-destructive/50"
            >
              <Trash2 className="h-4 w-4 text-destructive" />
            </Button>
          </div>
        </div>
        
        <div className="space-y-3">
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <Mail className="h-4 w-4 text-assistant-blue" />
            <span className="break-all">{email}</span>
          </div>
          
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <Phone className="h-4 w-4 text-assistant-green" />
            <span>{phone}</span>
          </div>
          
          <div className="flex items-start gap-3 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4 text-assistant-orange mt-0.5 flex-shrink-0" />
            <span className="break-words">{address}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}