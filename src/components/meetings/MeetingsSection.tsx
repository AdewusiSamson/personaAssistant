import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MeetingForm } from './MeetingForm';
import { MeetingCard } from './MeetingCard';
import { meetingAPI } from '@/services/api';
import { Meeting, MeetingSearchParams } from '@/types';
import { useToast } from '@/hooks/use-toast';
import { Plus, Search, Calendar, Filter } from 'lucide-react';

export const MeetingsSection = () => {
  const [meetings, setMeetings] = useState<Meeting[]>([]);
  const [searchParams, setSearchParams] = useState<MeetingSearchParams>({});
  const [showForm, setShowForm] = useState(false);
  const [editingMeeting, setEditingMeeting] = useState<Meeting | null>(null);
  const [loading, setLoading] = useState(false);
  const [showAdvancedSearch, setShowAdvancedSearch] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    loadMeetings();
  }, [searchParams]);

  const loadMeetings = async () => {
    try {
      setLoading(true);
      const data = await meetingAPI.searchMeetings(searchParams);
      setMeetings(data);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to load meetings';
      toast({
        title: "Error",
        description: message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleCreateMeeting = async (meetingData: Omit<Meeting, 'id'>) => {
    try {
      await meetingAPI.createMeeting(meetingData);
      setShowForm(false);
      loadMeetings();
      toast({
        title: "Success",
        description: "Meeting scheduled successfully",
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to schedule meeting';
      toast({
        title: "Error",
        description: message,
        variant: "destructive",
      });
    }
  };

  const handleUpdateMeeting = async (meetingData: Omit<Meeting, 'id'>) => {
    if (!editingMeeting?.id) return;
    
    try {
      await meetingAPI.updateMeeting(editingMeeting.id, meetingData);
      setEditingMeeting(null);
      loadMeetings();
      toast({
        title: "Success",
        description: "Meeting updated successfully",
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to update meeting';
      toast({
        title: "Error",
        description: message,
        variant: "destructive",
      });
    }
  };

  const handleDeleteMeeting = async (id: string) => {
    try {
      await meetingAPI.deleteMeeting(id);
      loadMeetings();
      toast({
        title: "Success",
        description: "Meeting deleted successfully",
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to delete meeting';
      toast({
        title: "Error",
        description: message,
        variant: "destructive",
      });
    }
  };

  const handleEdit = (meeting: Meeting) => {
    setEditingMeeting(meeting);
    setShowForm(true);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingMeeting(null);
  };


  const handleSearchChange = (field: keyof MeetingSearchParams, value: string) => {
    setSearchParams(prev => ({
      ...prev,
      // Map to backend parameter names
      [field === 'startDate' ? 'date' : field]: value || undefined
    }));
  };

  const clearSearch = () => {
    setSearchParams({});
  };

  if (showForm) {
    return (
      <MeetingForm
        meeting={editingMeeting || undefined}
        onSubmit={editingMeeting ? handleUpdateMeeting : handleCreateMeeting}
        onCancel={handleCancel}
        isEditing={!!editingMeeting}
      />
    );
  }

  return (
    <div className="space-y-6">
      <Card className="bg-gradient-to-br from-card to-secondary/20 border-border/50 shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span className="flex items-center gap-2">
              <Calendar className="h-6 w-6 text-assistant-blue" />
              Meetings & Appointments
            </span>
            <Button
              onClick={() => setShowForm(true)}
              className="bg-gradient-to-r from-assistant-green to-assistant-green-light hover:from-assistant-green-light hover:to-assistant-green transition-all duration-300 shadow-button"
            >
              <Plus className="mr-2 h-4 w-4" />
              Schedule Meeting
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search by title..."
                value={searchParams.title || ''}
                onChange={(e) => handleSearchChange('title', e.target.value)}
                className="pl-10 transition-all duration-200 focus:ring-2 focus:ring-assistant-blue/50"
              />
            </div>
            <Button
              variant="outline"
              onClick={() => setShowAdvancedSearch(!showAdvancedSearch)}
              className="px-3 hover:bg-secondary/80"
            >
              <Filter className="h-4 w-4" />
            </Button>
          </div>

          {showAdvancedSearch && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-secondary/20 rounded-lg border border-border/50">
              <div>
                <Input
                  type="date"
                  placeholder="Filter by date"
                  value={searchParams.startDate || ''}
                  onChange={(e) => handleSearchChange('startDate', e.target.value)}
                  className="transition-all duration-200 focus:ring-2 focus:ring-assistant-blue/50"
                />
              </div>
              <div>
                <Input
                  placeholder="Filter by location"
                  value={searchParams.location || ''}
                  onChange={(e) => handleSearchChange('location', e.target.value)}
                  className="transition-all duration-200 focus:ring-2 focus:ring-assistant-blue/50"
                />
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={clearSearch}
                  className="hover:bg-secondary/80"
                >
                  Clear
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {loading ? (
        <div className="text-center py-8">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-assistant-blue"></div>
          <p className="mt-2 text-muted-foreground">Loading meetings...</p>
        </div>
      ) : meetings.length === 0 ? (
        <Card className="bg-gradient-to-br from-card to-secondary/20 border-border/50 shadow-card">
          <CardContent className="py-12 text-center">
            <Calendar className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium text-foreground mb-2">
              {Object.keys(searchParams).some(key => searchParams[key as keyof MeetingSearchParams]) 
                ? 'No meetings found' 
                : 'No meetings scheduled'}
            </h3>
            <p className="text-muted-foreground mb-4">
              {Object.keys(searchParams).some(key => searchParams[key as keyof MeetingSearchParams])
                ? 'Try adjusting your search criteria.'
                : 'Get started by scheduling your first meeting.'}
            </p>
            {!Object.keys(searchParams).some(key => searchParams[key as keyof MeetingSearchParams]) && (
              <Button
                onClick={() => setShowForm(true)}
                className="bg-gradient-to-r from-assistant-green to-assistant-green-light hover:from-assistant-green-light hover:to-assistant-green transition-all duration-300 shadow-button"
              >
                <Plus className="mr-2 h-4 w-4" />
                Schedule Your First Meeting
              </Button>
            )}
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {meetings.map((meeting) => (
            <MeetingCard
              key={meeting.id}
              meeting={meeting}
              onEdit={handleEdit}
              onDelete={handleDeleteMeeting}
            />
          ))}
        </div>
      )}
    </div>
  );
};