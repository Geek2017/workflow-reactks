import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Label } from '@/components/ui/label';
import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import { WorkflowBuilder } from '@/components/workflows/WorkflowBuilder';
import { TriggerSidebar } from '@/components/workflows/TriggerSidebar';
import { ActionSidebar } from '@/components/workflows/ActionSidebar';
import { Save, Play, ArrowLeft, Settings, Eye, GitBranch, RefreshCw, Plus } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface WorkflowData {
  id: string;
  name: string;
  description?: string;
  status: 'active' | 'paused' | 'draft';
  nodes: any[];
  edges: any[];
  lastRun?: string;
  totalRuns: number;
  successRate: number;
  createdAt: string;
  updatedAt: string;
  settings?: {
    allowReEntry: boolean;
    allowMultipleOpportunities: boolean;
    stopOnResponse: boolean;
    timezone: string;
    timeWindow: boolean;
    fromName: string;
    fromEmail: string;
    fromNumber: string;
    markAsRead: boolean;
  };
}

interface EnrollmentRecord {
  id: string;
  contact: string;
  enrollmentReason: string;
  dateEnrolled: string;
  currentAction: string;
  status: 'active' | 'completed' | 'error';
}

export default function WorkflowEditor() {
  const { workflowId } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();

  // Sidebar state
  const [triggerSidebarOpen, setTriggerSidebarOpen] = useState(false);
  const [actionSidebarOpen, setActionSidebarOpen] = useState(false);

  // Workflow data
  const [workflow, setWorkflow] = useState<WorkflowData>({
    id: workflowId || 'new',
    name: 'New Workflow',
    description: '',
    status: 'draft',
    nodes: [
      {
        id: 'add-trigger',
        type: 'custom',
        position: { x: 300, y: 100 },
        data: {
          label: 'Add New Trigger',
          nodeType: 'add-new-trigger',
          workflowId: workflowId || 'new',
        },
      }
    ],
    edges: [],
    totalRuns: 0,
    successRate: 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    settings: {
      allowReEntry: false,
      allowMultipleOpportunities: false,
      stopOnResponse: false,
      timezone: 'America/New_York',
      timeWindow: false,
      fromName: 'Company Name',
      fromEmail: 'company@example.com',
      fromNumber: '+1234567890',
      markAsRead: false,
    }
  });

  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [enrollmentData, setEnrollmentData] = useState<EnrollmentRecord[]>([]);

  // Initialize with sample data
  useEffect(() => {
    // Sample enrollment data
    setEnrollmentData([
      {
        id: '1',
        contact: 'John Doe',
        enrollmentReason: 'Manual enrollment',
        dateEnrolled: '2024-01-15',
        currentAction: 'Step 1: Initial Contact',
        status: 'active'
      },
      {
        id: '2',
        contact: 'Jane Smith',
        enrollmentReason: 'API trigger',
        dateEnrolled: '2024-02-01',
        currentAction: 'Step 2: Send Email',
        status: 'completed'
      },
      {
        id: '3',
        contact: 'Alice Johnson',
        enrollmentReason: 'Schedule trigger',
        dateEnrolled: '2024-02-10',
        currentAction: 'Error: Invalid phone number',
        status: 'error'
      },
    ]);
  }, [workflowId]);

  const handleAddTrigger = useCallback((trigger: any) => {
    console.log('🎯 Adding trigger:', trigger);
    
    const newTriggerNode = {
      id: `${workflowId}-trigger-${Date.now()}`,
      type: 'custom',
      position: { x: 300, y: 100 },
      data: {
        label: trigger.name,
        nodeType: trigger.nodeType,
        workflowId: workflowId || 'new',
        ...trigger
      },
    };

    setWorkflow(prev => ({
      ...prev,
      nodes: [newTriggerNode, ...prev.nodes.filter(n => n.data.nodeType !== 'add-new-trigger')],
    }));
    
    setHasUnsavedChanges(true);
    setTriggerSidebarOpen(false);
    
    toast({
      title: "Trigger Added",
      description: `${trigger.name} trigger has been added to your workflow.`,
    });
  }, [workflowId, toast]);

  const handleAddAction = useCallback((action: any) => {
    console.log('🎯 Adding action:', action);
    
    const newActionNode = {
      id: `${workflowId}-action-${Date.now()}`,
      type: 'custom',
      position: { x: 400, y: 300 },
      data: {
        label: action.name,
        nodeType: action.nodeType,
        workflowId: workflowId || 'new',
        ...action
      },
    };

    setWorkflow(prev => ({
      ...prev,
      nodes: [...prev.nodes, newActionNode],
    }));
    
    setHasUnsavedChanges(true);
    setActionSidebarOpen(false);
    
    toast({
      title: "Action Added",
      description: `${action.name} action has been added to your workflow.`,
    });
  }, [workflowId, toast]);

  const handleNodesChange = useCallback((newNodes: any[]) => {
    setWorkflow(prev => ({
      ...prev,
      nodes: newNodes,
    }));
    setHasUnsavedChanges(true);
  }, []);

  const handleEdgesChange = useCallback((newEdges: any[]) => {
    setWorkflow(prev => ({
      ...prev,
      edges: newEdges,
    }));
    setHasUnsavedChanges(true);
  }, []);

  const handleSave = async () => {
    try {
      // Save workflow logic here
      console.log('Saving workflow:', workflow);
      setHasUnsavedChanges(false);
      toast({
        title: "Workflow Saved",
        description: "Your workflow has been saved successfully.",
      });
    } catch (error) {
      toast({
        title: "Save Failed",
        description: "Failed to save workflow. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handlePublish = async () => {
    try {
      setWorkflow(prev => ({ ...prev, status: 'active' }));
      await handleSave();
      toast({
        title: "Workflow Published",
        description: "Your workflow is now active and running.",
      });
    } catch (error) {
      toast({
        title: "Publish Failed",
        description: "Failed to publish workflow. Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-gray-50">
        {/* Trigger Sidebar */}
        {triggerSidebarOpen && (
          <TriggerSidebar
            onAddTrigger={handleAddTrigger}
            onClose={() => setTriggerSidebarOpen(false)}
          />
        )}

        {/* Action Sidebar */}
        {actionSidebarOpen && (
          <ActionSidebar
            onAddAction={handleAddAction}
            onClose={() => setActionSidebarOpen(false)}
          />
        )}

        {/* Main Content */}
        <div className="flex-1 flex flex-col">
          {/* Top Navigation */}
          <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" onClick={() => navigate('/workflows')}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Workflows
              </Button>
              <div>
                <h1 className="text-xl font-semibold">{workflow.name}</h1>
                <div className="flex items-center gap-2 mt-1">
                  <Badge variant={workflow.status === 'active' ? 'default' : 'secondary'}>
                    {workflow.status}
                  </Badge>
                  {hasUnsavedChanges && (
                    <Badge variant="outline" className="text-orange-600 border-orange-200">
                      Unsaved Changes
                    </Badge>
                  )}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setTriggerSidebarOpen(true)}
                className="gap-2"
              >
                <Plus className="h-4 w-4" />
                Add Trigger
              </Button>
              
              <Button
                variant="outline"
                size="sm"
                onClick={() => setActionSidebarOpen(true)}
                className="gap-2"
              >
                <Plus className="h-4 w-4" />
                Add Action
              </Button>

              <Button variant="outline" size="sm">
                <Eye className="h-4 w-4 mr-2" />
                Preview
              </Button>
              
              <Button variant="outline" size="sm" onClick={handleSave}>
                <Save className="h-4 w-4 mr-2" />
                Save
              </Button>
              
              <Button size="sm" onClick={handlePublish}>
                <Play className="h-4 w-4 mr-2" />
                Publish
              </Button>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1">
            <Tabs defaultValue="builder" className="h-full">
              <div className="bg-white border-b border-gray-200 px-6">
                <TabsList className="grid w-auto grid-cols-4">
                  <TabsTrigger value="builder" className="flex items-center gap-2">
                    <GitBranch className="h-4 w-4" />
                    Builder
                  </TabsTrigger>
                  <TabsTrigger value="settings" className="flex items-center gap-2">
                    <Settings className="h-4 w-4" />
                    Settings
                  </TabsTrigger>
                  <TabsTrigger value="analytics" className="flex items-center gap-2">
                    <RefreshCw className="h-4 w-4" />
                    Analytics
                  </TabsTrigger>
                  <TabsTrigger value="enrollments" className="flex items-center gap-2">
                    <Eye className="h-4 w-4" />
                    Enrollments
                  </TabsTrigger>
                </TabsList>
              </div>

              <TabsContent value="builder" className="m-0 h-full">
                <div className="h-[calc(100vh-160px)]">
                  <WorkflowBuilder
                    workflowId={workflowId}
                    nodes={workflow.nodes}
                    edges={workflow.edges}
                    onNodesChange={handleNodesChange}
                    onEdgesChange={handleEdgesChange}
                  />
                </div>
              </TabsContent>

              {/* Settings Tab */}
              <TabsContent value="settings" className="p-6">
                <div className="max-w-4xl space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Basic Settings</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="name">Workflow Name</Label>
                          <Input
                            id="name"
                            value={workflow.name}
                            onChange={(e) => setWorkflow(prev => ({ ...prev, name: e.target.value }))}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="status">Status</Label>
                          <Select
                            value={workflow.status}
                            onValueChange={(value: 'active' | 'paused' | 'draft') =>
                              setWorkflow(prev => ({ ...prev, status: value }))
                            }
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="draft">Draft</SelectItem>
                              <SelectItem value="active">Active</SelectItem>
                              <SelectItem value="paused">Paused</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="description">Description</Label>
                        <Textarea
                          id="description"
                          value={workflow.description}
                          onChange={(e) => setWorkflow(prev => ({ ...prev, description: e.target.value }))}
                          placeholder="Describe what this workflow does..."
                        />
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Advanced Settings</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="allowReEntry">Allow Re-Entry</Label>
                          <Switch
                            id="allowReEntry"
                            checked={workflow.settings?.allowReEntry}
                            onCheckedChange={(checked) =>
                              setWorkflow(prev => ({
                                ...prev,
                                settings: { ...prev.settings, allowReEntry: checked },
                              }))
                            }
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="allowMultipleOpportunities">Allow Multiple Opportunities</Label>
                          <Switch
                            id="allowMultipleOpportunities"
                            checked={workflow.settings?.allowMultipleOpportunities}
                            onCheckedChange={(checked) =>
                              setWorkflow(prev => ({
                                ...prev,
                                settings: { ...prev.settings, allowMultipleOpportunities: checked },
                              }))
                            }
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="stopOnResponse">Stop On Response</Label>
                          <Switch
                            id="stopOnResponse"
                            checked={workflow.settings?.stopOnResponse}
                            onCheckedChange={(checked) =>
                              setWorkflow(prev => ({
                                ...prev,
                                settings: { ...prev.settings, stopOnResponse: checked },
                              }))
                            }
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="timezone">Timezone</Label>
                          <Select
                            value={workflow.settings?.timezone}
                            onValueChange={(value: string) =>
                              setWorkflow(prev => ({
                                ...prev,
                                settings: { ...prev.settings, timezone: value },
                              }))
                            }
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="America/New_York">America/New_York</SelectItem>
                              <SelectItem value="America/Los_Angeles">America/Los_Angeles</SelectItem>
                              {/* Add more timezones as needed */}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="timeWindow">Time Window</Label>
                        <Switch
                          id="timeWindow"
                          checked={workflow.settings?.timeWindow}
                          onCheckedChange={(checked) =>
                            setWorkflow(prev => ({
                              ...prev,
                              settings: { ...prev.settings, timeWindow: checked },
                            }))
                          }
                        />
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Communication Settings</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-3 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="fromName">From Name</Label>
                          <Input
                            id="fromName"
                            value={workflow.settings?.fromName}
                            onChange={(e) =>
                              setWorkflow(prev => ({
                                ...prev,
                                settings: { ...prev.settings, fromName: e.target.value },
                              }))
                            }
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="fromEmail">From Email</Label>
                          <Input
                            id="fromEmail"
                            type="email"
                            value={workflow.settings?.fromEmail}
                            onChange={(e) =>
                              setWorkflow(prev => ({
                                ...prev,
                                settings: { ...prev.settings, fromEmail: e.target.value },
                              }))
                            }
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="fromNumber">From Number</Label>
                          <Input
                            id="fromNumber"
                            value={workflow.settings?.fromNumber}
                            onChange={(e) =>
                              setWorkflow(prev => ({
                                ...prev,
                                settings: { ...prev.settings, fromNumber: e.target.value },
                              }))
                            }
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="markAsRead">Mark As Read</Label>
                        <Switch
                          id="markAsRead"
                          checked={workflow.settings?.markAsRead}
                          onCheckedChange={(checked) =>
                            setWorkflow(prev => ({
                              ...prev,
                              settings: { ...prev.settings, markAsRead: checked },
                            }))
                          }
                        />
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              {/* Analytics Tab */}
              <TabsContent value="analytics" className="p-6">
                <div className="space-y-6">
                  <div className="grid grid-cols-4 gap-4">
                    <Card>
                      <CardContent className="p-6">
                        <div className="text-2xl font-bold">{workflow.totalRuns}</div>
                        <p className="text-xs text-muted-foreground">Total Runs</p>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardContent className="p-6">
                        <div className="text-2xl font-bold">{workflow.successRate}%</div>
                        <p className="text-xs text-muted-foreground">Success Rate</p>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardContent className="p-6">
                        <div className="text-2xl font-bold">24</div>
                        <p className="text-xs text-muted-foreground">Active Enrollments</p>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardContent className="p-6">
                        <div className="text-2xl font-bold">156</div>
                        <p className="text-xs text-muted-foreground">Completed</p>
                      </CardContent>
                    </Card>
                  </div>
                  {/* Add charts and analytics here */}
                </div>
              </TabsContent>

              {/* Enrollments Tab */}
              <TabsContent value="enrollments" className="p-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Workflow Enrollments</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Contact</TableHead>
                          <TableHead>Enrollment Reason</TableHead>
                          <TableHead>Date Enrolled</TableHead>
                          <TableHead>Current Action</TableHead>
                          <TableHead>Status</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {enrollmentData.map((record) => (
                          <TableRow key={record.id}>
                            <TableCell>{record.contact}</TableCell>
                            <TableCell>{record.enrollmentReason}</TableCell>
                            <TableCell>{record.dateEnrolled}</TableCell>
                            <TableCell>{record.currentAction}</TableCell>
                            <TableCell>
                              <Badge variant={record.status === 'active' ? 'default' : 'secondary'}>
                                {record.status}
                              </Badge>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </SidebarProvider>
  );
}
