import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Meeting } from '@/types';
import { Edit, Trash2, Clock, MapPin, Calendar as CalendarIcon, FileText } from 'lucide-react';

interface MeetingCardProps {
  meeting: Meeting;
  onEdit: (meeting: Meeting) => void;
  onDelete: (id: string) => void;
}

export const MeetingCard = ({ meeting, onEdit, onDelete }: MeetingCardProps) => {
  // Safe date parsing with fallbacks
  const startDate = meeting.startTime ? new Date(meeting.startTime) : null;
  const endDate = meeting.endTime ? new Date(meeting.endTime) : null;
  
  const isToday = startDate ? startDate.toDateString() === new Date().toDateString() : false;
  const isPast = endDate ? endDate < new Date() : false;
  
  const formatTime = (date: Date | null) => {
    if (!date || isNaN(date.getTime())) return 'Invalid Time';
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };
  
  const formatDate = (date: Date | null) => {
    if (!date || isNaN(date.getTime())) return 'Invalid Date';
    return date.toLocaleDateString([], { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  // Handle location field inconsistency
  const location = meeting.Location || meeting.location || 'No location';

  return (
    <Card className={`bg-gradient-to-br from-card to-secondary/20 border-border/50 shadow-card hover:shadow-elegant transition-all duration-300 hover:scale-[1.02] group ${
      isToday ? 'ring-2 ring-assistant-orange/30' : ''
    }`}>
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-start gap-3 flex-1">
            <div className={`h-12 w-12 rounded-full flex items-center justify-center text-white shadow-button ${
              isToday ? 'bg-gradient-to-br from-assistant-orange to-assistant-orange-light' :
              isPast ? 'bg-gradient-to-br from-muted to-muted-foreground' :
              'bg-gradient-to-br from-assistant-blue to-assistant-blue-light'
            }`}>
              <CalendarIcon className="h-6 w-6" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="text-lg font-semibold text-foreground group-hover:text-assistant-blue transition-colors duration-200 truncate">
                  {meeting.title}
                </h3>
                {isToday && (
                  <Badge variant="secondary" className="bg-assistant-orange/20 text-assistant-orange border-assistant-orange/30">
                    Today
                  </Badge>
                )}
                {isPast && (
                  <Badge variant="secondary" className="bg-muted text-muted-foreground">
                    Past
                  </Badge>
                )}
              </div>
            </div>
          </div>
          
          <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <Button
              size="sm"
              variant="outline"
              onClick={() => onEdit(meeting)}
              className="h-8 w-8 p-0 hover:bg-assistant-blue/10 hover:border-assistant-blue/50"
            >
              <Edit className="h-4 w-4 text-assistant-blue" />
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => meeting.id && onDelete(meeting.id)}
              className="h-8 w-8 p-0 hover:bg-destructive/10 hover:border-destructive/50"
            >
              <Trash2 className="h-4 w-4 text-destructive" />
            </Button>
          </div>
        </div>
        
        <div className="space-y-3">
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <FileText className="h-4 w-4 text-assistant-blue" />
            <span className="break-words">{meeting.description}</span>
          </div>
          
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <CalendarIcon className="h-4 w-4 text-assistant-green" />
            <span>{formatDate(startDate)}</span>
          </div>
          
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <Clock className="h-4 w-4 text-assistant-orange" />
            <span>{formatTime(startDate)} - {formatTime(endDate)}</span>
          </div>
          
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4 text-assistant-blue" />
            <span className="break-words">{location}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};