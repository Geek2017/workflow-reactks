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
import { Search, User, UserPlus, UserCheck, Tag, UserX, MinusCircle, StickyNote, Copy, MessageCircle, Crown } from 'lucide-react';

interface ActionSidebarProps {
  onAddAction: (action: any) => void;
  onClose: () => void;
}

const actionCategories = {
  contact: [
    {
      id: 'find-contact',
      name: 'Find Contact',
      icon: User,
      color: 'bg-purple-100 text-purple-600',
      nodeType: 'find-contact'
    },
    {
      id: 'create-contact',
      name: 'Create Contact',
      icon: UserPlus,
      color: 'bg-green-100 text-green-600',
      nodeType: 'create-contact'
    },
    {
      id: 'update-contact-field',
      name: 'Update Contact Field',
      icon: UserCheck,
      color: 'bg-orange-100 text-orange-600',
      nodeType: 'update-contact-field'
    },
    {
      id: 'add-contact-tag',
      name: 'Add Contact Tag',
      icon: Tag,
      color: 'bg-purple-100 text-purple-600',
      nodeType: 'add-contact-tag'
    },
    {
      id: 'remove-contact-tag',
      name: 'Remove Contact Tag',
      icon: Tag,
      color: 'bg-red-100 text-red-600',
      nodeType: 'remove-contact-tag'
    },
    {
      id: 'assign-to-user',
      name: 'Assign To User',
      icon: UserCheck,
      color: 'bg-cyan-100 text-cyan-600',
      nodeType: 'assign-to-user'
    },
    {
      id: 'remove-assigned-user',
      name: 'Remove Assigned User',
      icon: UserX,
      color: 'bg-gray-100 text-gray-600',
      nodeType: 'remove-assigned-user'
    },
    {
      id: 'enable-disable-dnd',
      name: 'Enable/Disable DND',
      icon: MinusCircle,
      color: 'bg-yellow-100 text-yellow-600',
      nodeType: 'enable-disable-dnd'
    },
    {
      id: 'add-to-notes',
      name: 'Add To Notes',
      icon: StickyNote,
      color: 'bg-indigo-100 text-indigo-600',
      nodeType: 'add-to-notes'
    },
    {
      id: 'copy-contact',
      name: 'Copy Contact',
      icon: Copy,
      color: 'bg-pink-100 text-pink-600',
      nodeType: 'copy-contact',
      premium: true
    }
  ],
  communication: [
    {
      id: 'edit-conversation',
      name: 'Edit Conversation',
      icon: MessageCircle,
      color: 'bg-blue-100 text-blue-600',
      nodeType: 'edit-conversation'
    }
  ]
};

export function ActionSidebar({ onAddAction, onClose }: ActionSidebarProps) {
  const [searchTerm, setSearchTerm] = useState('');

  const allActions = [...actionCategories.contact, ...actionCategories.communication];
  
  const filteredActions = allActions.filter(action =>
    action.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSelectAction = (action: any) => {
    onAddAction(action);
    onClose();
  };

  return (
    <Sidebar className="w-80" variant="sidebar" collapsible="none">
      <SidebarContent className="p-4">
        <div className="space-y-4">
          {/* Header */}
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">Actions</h3>
            <Button variant="ghost" size="sm" onClick={onClose}>
              ×
            </Button>
          </div>
          
          <p className="text-sm text-muted-foreground">
            Pick an action for this step
          </p>

          {/* Search */}
          <div className="relative">
            <Input
              placeholder="Search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="border-2 border-purple-200 focus:border-purple-400 rounded-lg text-xs"
            />
          </div>

          <div className="space-y-4 max-h-96 overflow-y-auto">
            {/* Contact Actions */}
            <SidebarGroup>
              <SidebarGroupLabel className="text-xs">Contact</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {actionCategories.contact
                    .filter(action => 
                      action.name.toLowerCase().includes(searchTerm.toLowerCase())
                    )
                    .map((action) => {
                      const Icon = action.icon;
                      return (
                        <SidebarMenuItem key={action.id}>
                          <SidebarMenuButton
                            onClick={() => handleSelectAction(action)}
                            className="w-full justify-start h-auto p-3 relative"
                          >
                            <div className={`p-2 rounded-md mr-3 ${action.color}`}>
                              <Icon className="h-4 w-4" />
                            </div>
                            <span className="text-sm flex-1">{action.name}</span>
                            {action.premium && (
                              <Crown className="h-4 w-4 text-yellow-500" />
                            )}
                          </SidebarMenuButton>
                        </SidebarMenuItem>
                      );
                    })}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            {/* Communication Actions */}
            <SidebarGroup>
              <SidebarGroupLabel className="text-xs">Communication</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {actionCategories.communication
                    .filter(action => 
                      action.name.toLowerCase().includes(searchTerm.toLowerCase())
                    )
                    .map((action) => {
                      const Icon = action.icon;
                      return (
                        <SidebarMenuItem key={action.id}>
                          <SidebarMenuButton
                            onClick={() => handleSelectAction(action)}
                            className="w-full justify-start h-auto p-3"
                          >
                            <div className={`p-2 rounded-md mr-3 ${action.color}`}>
                              <Icon className="h-4 w-4" />
                            </div>
                            <span className="text-sm">{action.name}</span>
                          </SidebarMenuButton>
                        </SidebarMenuItem>
                      );
                    })}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </div>
        </div>
      </SidebarContent>
    </Sidebar>
  );
}
