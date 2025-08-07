import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { meetingAPI } from '@/services/api';
import { Meeting } from '@/types';
import { useToast } from '@/hooks/use-toast';
import { Bell, Clock, MapPin, Calendar, FileText, Sparkles } from 'lucide-react';

export const RemindersSection = () => {
  const [reminders, setReminders] = useState<Meeting[]>([]);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    loadReminders();
    // Refresh reminders every 5 minutes
    const interval = setInterval(loadReminders, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  const loadReminders = async () => {
    try {
      setLoading(true);
      const data = await meetingAPI.getTodaysReminders();
      setReminders(data);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Failed to load reminders";
      toast({
        title: "Error",
        description: message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const formatTime = (timeString: string) => {
    return new Date(timeString).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString([], {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getTimeStatus = (startTime: string, endTime: string) => {
    const now = new Date();
    const start = new Date(startTime);
    const end = new Date(endTime);
    
    if (now < start) {
      const diffMs = start.getTime() - now.getTime();
      const diffMins = Math.floor(diffMs / (1000 * 60));
      const diffHours = Math.floor(diffMins / 60);
      
    if (isNaN(start.getTime()) || isNaN(end.getTime())) {
      return { status: 'invalid', text: 'Invalid time', color: 'muted' };
    }


      if (diffMins < 30) return { status: 'urgent', text: `Starts in ${diffMins} minutes`, color: 'assistant-orange' };
      if (diffHours < 2) return { status: 'soon', text: `Starts in ${diffHours}h ${diffMins % 60}m`, color: 'assistant-blue' };
      return { status: 'later', text: `Starts at ${formatTime(startTime)}`, color: 'assistant-green' };
    } else if (now >= start && now <= end) {
      return { status: 'ongoing', text: 'Ongoing now', color: 'assistant-orange' };
    } else {
      return { status: 'completed', text: 'Completed', color: 'muted' };
    }
  };

  return (
    <div className="space-y-6">
      <Card className="bg-gradient-to-br from-card to-secondary/20 border-border/50 shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-xl">
            <Bell className="h-6 w-6 text-assistant-orange" />
            Today's Reminders
            <Badge variant="secondary" className="ml-2 bg-assistant-orange/20 text-assistant-orange border-assistant-orange/30">
              {reminders.length}
            </Badge>
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            {new Date().toLocaleDateString([], { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </p>
        </CardHeader>
      </Card>

      {loading ? (
        <div className="text-center py-8">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-assistant-orange"></div>
          <p className="mt-2 text-muted-foreground">Loading today's reminders...</p>
        </div>
      ) : reminders.length === 0 ? (
        <Card className="bg-gradient-to-br from-card to-secondary/20 border-border/50 shadow-card">
          <CardContent className="py-12 text-center">
            <div className="relative mb-6">
              <Sparkles className="mx-auto h-16 w-16 text-assistant-green opacity-70" />
              <div className="absolute inset-0 mx-auto h-16 w-16 bg-gradient-to-r from-assistant-green to-assistant-blue rounded-full blur-xl opacity-20"></div>
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-2">
              No reminders for today
            </h3>
            <p className="text-muted-foreground">
              Enjoy your free day! You have no meetings or appointments scheduled for today.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {reminders.map((meeting) => {
            const timeStatus = getTimeStatus(meeting.startTime, meeting.endTime);
            
            return (
              <Card 
                key={meeting.id} 
                className={`bg-gradient-to-br from-card to-secondary/20 border-border/50 shadow-card hover:shadow-elegant transition-all duration-300 ${
                  timeStatus.status === 'urgent' ? 'ring-2 ring-assistant-orange/40 animate-pulse' :
                  timeStatus.status === 'ongoing' ? 'ring-2 ring-assistant-blue/40' : ''
                }`}
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start gap-4 flex-1">
                      <div className={`h-12 w-12 rounded-full flex items-center justify-center text-white shadow-button ${
                        timeStatus.status === 'urgent' ? 'bg-gradient-to-br from-assistant-orange to-assistant-orange-light animate-pulse' :
                        timeStatus.status === 'ongoing' ? 'bg-gradient-to-br from-assistant-blue to-assistant-blue-light' :
                        timeStatus.status === 'completed' ? 'bg-gradient-to-br from-muted to-muted-foreground' :
                        'bg-gradient-to-br from-assistant-green to-assistant-green-light'
                      }`}>
                        <Calendar className="h-6 w-6" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-lg font-semibold text-foreground truncate">
                            {meeting.title}
                          </h3>
                          <Badge 
                            variant="secondary" 
                            className={`bg-${timeStatus.color}/20 text-${timeStatus.color} border-${timeStatus.color}/30 whitespace-nowrap`}
                          >
                            {timeStatus.text}
                          </Badge>
                        </div>
                        
                        <div className="space-y-2">
                          <div className="flex items-center gap-3 text-sm text-muted-foreground">
                            <FileText className="h-4 w-4 text-assistant-blue flex-shrink-0" />
                            <span className="break-words">{meeting.description}</span>
                          </div>
                          
                          <div className="flex items-center gap-3 text-sm text-muted-foreground">
                            <Clock className="h-4 w-4 text-assistant-orange flex-shrink-0" />
                            <span>
                              {formatTime(meeting.startTime)} - {formatTime(meeting.endTime)}
                            </span>
                          </div>
                          
                          <div className="flex items-center gap-3 text-sm text-muted-foreground">
                            <MapPin className="h-4 w-4 text-assistant-green flex-shrink-0" />
                            <span className="break-words">{meeting.Location || meeting.location}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
};