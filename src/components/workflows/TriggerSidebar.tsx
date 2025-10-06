import React, { useState } from 'react';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Plus, Search, Calendar, User, UserCheck, MinusCircle, Tag, StickyNote, Bell } from 'lucide-react';

interface TriggerSidebarProps {
  onAddTrigger: (trigger: any) => void;
  onClose: () => void;
}

const triggerCategories = {
  contact: [
    {
      id: 'birthday-reminder',
      name: 'Birthday Reminder',
      icon: Calendar,
      color: 'bg-purple-100 text-purple-600',
      nodeType: 'birthday-reminder'
    },
    {
      id: 'contact-changed',
      name: 'Contact Changed',
      icon: UserCheck,
      color: 'bg-blue-100 text-blue-600',
      nodeType: 'contact-changed'
    },
    {
      id: 'contact-created',
      name: 'Contact Created',
      icon: User,
      color: 'bg-green-100 text-green-600',
      nodeType: 'contact-created'
    },
    {
      id: 'contact-dnd',
      name: 'Contact DND',
      icon: MinusCircle,
      color: 'bg-red-100 text-red-600',
      nodeType: 'contact-dnd'
    },
    {
      id: 'contact-tag',
      name: 'Contact Tag',
      icon: Tag,
      color: 'bg-yellow-100 text-yellow-600',
      nodeType: 'contact-tag'
    }
  ],
  activity: [
    {
      id: 'note-added',
      name: 'Note Added',
      icon: StickyNote,
      color: 'bg-orange-100 text-orange-600',
      nodeType: 'note-added'
    },
    {
      id: 'task-added',
      name: 'Task Added',
      icon: UserCheck,
      color: 'bg-cyan-100 text-cyan-600',
      nodeType: 'task-added'
    },
    {
      id: 'task-reminder',
      name: 'Task Reminder',
      icon: Bell,
      color: 'bg-purple-100 text-purple-600',
      nodeType: 'task-reminder'
    }
  ]
};

export function TriggerSidebar({ onAddTrigger, onClose }: TriggerSidebarProps) {
  const [searchTerm, setSearchTerm] = useState('');

  const allTriggers = [...triggerCategories.contact, ...triggerCategories.activity];
  
  const filteredTriggers = allTriggers.filter(trigger =>
    trigger.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSelectTrigger = (trigger: any) => {
    onAddTrigger(trigger);
    onClose();
  };

  return (
    <Sidebar className="w-80" variant="sidebar" collapsible="none">
      <SidebarContent className="p-4">
        <div className="space-y-4">
          {/* Header */}
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">Workflow Triggers</h3>
            <Button variant="ghost" size="sm" onClick={onClose}>
              ×
            </Button>
          </div>
          
          <p className="text-sm text-muted-foreground">
            Adds a workflow trigger, and on execution, the Contact gets added to the workflow.
          </p>

          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Search Trigger"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 text-xs"
            />
          </div>

          {/* Add New Trigger Button */}
          <div className="border-2 border-dashed border-purple-300 rounded-lg p-4 text-center bg-purple-50">
            <Button
              variant="ghost"
              className="w-full text-purple-600 hover:text-purple-700 hover:bg-purple-100"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add New Trigger
            </Button>
          </div>

          {/* Contact Triggers */}
          <SidebarGroup>
            <SidebarGroupLabel className="text-xs">Contact</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {triggerCategories.contact
                  .filter(trigger => 
                    trigger.name.toLowerCase().includes(searchTerm.toLowerCase())
                  )
                  .map((trigger) => {
                    const Icon = trigger.icon;
                    return (
                      <SidebarMenuItem key={trigger.id}>
                        <SidebarMenuButton
                          onClick={() => handleSelectTrigger(trigger)}
                          className="w-full justify-start h-auto p-3"
                        >
                          <div className={`p-2 rounded-md mr-3 ${trigger.color}`}>
                            <Icon className="h-4 w-4" />
                          </div>
                          <span className="text-sm">{trigger.name}</span>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    );
                  })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>

          {/* Activity Triggers */}
          <SidebarGroup>
            <SidebarGroupLabel className="text-xs">Activity</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {triggerCategories.activity
                  .filter(trigger => 
                    trigger.name.toLowerCase().includes(searchTerm.toLowerCase())
                  )
                  .map((trigger) => {
                    const Icon = trigger.icon;
                    return (
                      <SidebarMenuItem key={trigger.id}>
                        <SidebarMenuButton
                          onClick={() => handleSelectTrigger(trigger)}
                          className="w-full justify-start h-auto p-3"
                        >
                          <div className={`p-2 rounded-md mr-3 ${trigger.color}`}>
                            <Icon className="h-4 w-4" />
                          </div>
                          <span className="text-sm">{trigger.name}</span>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    );
                  })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </div>
      </SidebarContent>
    </Sidebar>
  );
}
