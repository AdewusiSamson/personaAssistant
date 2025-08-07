import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Meeting } from '@/types';
import { Plus, Calendar, Save } from 'lucide-react';

interface MeetingFormProps {
  meeting?: Meeting;
  onSubmit: (meeting: Omit<Meeting, 'id'>) => void;
  onCancel: () => void;
  isEditing?: boolean;
}

export const MeetingForm = ({ meeting, onSubmit, onCancel, isEditing = false }: MeetingFormProps) => {
  const [formData, setFormData] = useState({
    title: meeting?.title || '',
    description: meeting?.description || '',
    startTime: meeting?.startTime ? new Date(meeting.startTime).toISOString().slice(0, 16) : '',
    endTime: meeting?.endTime ? new Date(meeting.endTime).toISOString().slice(0, 16) : '',
    location: meeting?.location || '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      startTime: new Date(formData.startTime).toISOString(),
      endTime: new Date(formData.endTime).toISOString(),
    });
  };

  const handleChange = (field: keyof typeof formData) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData(prev => ({ ...prev, [field]: e.target.value }));
  };

  return (
    <Card className="bg-gradient-to-br from-card to-secondary/20 border-border/50 shadow-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-xl">
          {isEditing ? <Save className="h-5 w-5 text-assistant-blue" /> : <Calendar className="h-5 w-5 text-assistant-green" />}
          {isEditing ? 'Edit Meeting' : 'Schedule New Meeting'}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="title" className="text-sm font-medium">Meeting Title</Label>
            <Input
              id="title"
              value={formData.title}
              onChange={handleChange('title')}
              placeholder="Enter meeting title"
              required
              className="transition-all duration-200 focus:ring-2 focus:ring-assistant-blue/50"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="description" className="text-sm font-medium">Description</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={handleChange('description')}
              placeholder="Enter meeting description"
              required
              className="min-h-[80px] transition-all duration-200 focus:ring-2 focus:ring-assistant-blue/50 resize-none"
            />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="startTime" className="text-sm font-medium">Start Time</Label>
              <Input
                id="startTime"
                type="datetime-local"
                value={formData.startTime}
                onChange={handleChange('startTime')}
                required
                className="transition-all duration-200 focus:ring-2 focus:ring-assistant-blue/50"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="endTime" className="text-sm font-medium">End Time</Label>
              <Input
                id="endTime"
                type="datetime-local"
                value={formData.endTime}
                onChange={handleChange('endTime')}
                required
                className="transition-all duration-200 focus:ring-2 focus:ring-assistant-blue/50"
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="location" className="text-sm font-medium">Location</Label>
            <Input
              id="location"
              value={formData.location}
              onChange={handleChange('location')}
              placeholder="Enter meeting location"
              required
              className="transition-all duration-200 focus:ring-2 focus:ring-assistant-blue/50"
            />
          </div>
          
          <div className="flex gap-3 pt-4">
            <Button
              type="submit"
              className="flex-1 h-11 bg-gradient-to-r from-assistant-blue to-assistant-blue-light hover:from-assistant-blue-light hover:to-assistant-blue transition-all duration-300 shadow-button"
            >
              {isEditing ? <Save className="mr-2 h-4 w-4" /> : <Plus className="mr-2 h-4 w-4" />}
              {isEditing ? 'Update Meeting' : 'Schedule Meeting'}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={onCancel}
              className="px-6 h-11 hover:bg-secondary/80 transition-all duration-200"
            >
              Cancel
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};