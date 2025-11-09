import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './components/ui/card';
import { Button } from './components/ui/button';
import { Input } from './components/ui/input';
import { Label } from './components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './components/ui/select';
import { Badge } from './components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './components/ui/dialog';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from './components/ui/sheet';
import { Alert, AlertDescription, AlertTitle } from './components/ui/alert';
import { ScrollArea } from './components/ui/scroll-area';
import { Bell, Users, Clock, AlertCircle, CheckCircle2, Phone, UserPlus, Activity, Stethoscope, UserCheck, AlertTriangle, TrendingUp, Menu, ArrowRight, Zap, Volume2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Nurse {
  id: number;
  name: string;
  status: 'available' | 'busy' | 'break';
  currentPatient?: Patient;
  patientsSeenToday: number;
  room: string;
}

interface Patient {
  id: number;
  name: string;
  phone: string;
  triageLevel: 1 | 2 | 3;
  checkInTime: Date;
  position: number;
  status: 'waiting' | 'called' | 'in-consultation' | 'seen';
  assignedNurse?: number;
  estimatedWaitMinutes?: number;
}

export default function App() {
  const [nurses, setNurses] = useState<Nurse[]>([
    {
      id: 1,
      name: 'Nurse Sarah',
      status: 'busy',
      patientsSeenToday: 12,
      room: 'Room A'
    },
    {
      id: 2,
      name: 'Nurse Jean',
      status: 'available',
      patientsSeenToday: 15,
      room: 'Room B'
    },
    {
      id: 3,
      name: 'Nurse Grace',
      status: 'available',
      patientsSeenToday: 10,
      room: 'Room C'
    },
    {
      id: 4,
      name: 'Dr. Michel',
      status: 'busy',
      patientsSeenToday: 8,
      room: 'Room D'
    }
  ]);

  const [patients, setPatients] = useState<Patient[]>([
    {
      id: 1,
      name: 'Maria Santos',
      phone: '+250 788 123 456',
      triageLevel: 1,
      checkInTime: new Date(Date.now() - 45 * 60000),
      position: 1,
      status: 'waiting',
      estimatedWaitMinutes: 5
    },
    {
      id: 2,
      name: 'John Mugisha',
      phone: '+250 788 234 567',
      triageLevel: 2,
      checkInTime: new Date(Date.now() - 90 * 60000),
      position: 2,
      status: 'waiting',
      estimatedWaitMinutes: 15
    },
    {
      id: 3,
      name: 'Grace Uwase',
      phone: '+250 788 345 678',
      triageLevel: 3,
      checkInTime: new Date(Date.now() - 120 * 60000),
      position: 3,
      status: 'waiting',
      estimatedWaitMinutes: 25
    },
    {
      id: 4,
      name: 'David Nkunda',
      phone: '+250 788 456 789',
      triageLevel: 2,
      checkInTime: new Date(Date.now() - 60 * 60000),
      position: 4,
      status: 'in-consultation',
      assignedNurse: 1
    },
    {
      id: 5,
      name: 'Sarah Kamanzi',
      phone: '+250 788 567 890',
      triageLevel: 3,
      checkInTime: new Date(Date.now() - 150 * 60000),
      position: 5,
      status: 'waiting',
      estimatedWaitMinutes: 35
    },
    {
      id: 6,
      name: 'Paul Habimana',
      phone: '+250 788 678 901',
      triageLevel: 1,
      checkInTime: new Date(Date.now() - 30 * 60000),
      position: 6,
      status: 'called',
      assignedNurse: 2
    },
    {
      id: 7,
      name: 'Emma Mutesi',
      phone: '+250 788 789 012',
      triageLevel: 2,
      checkInTime: new Date(Date.now() - 180 * 60000),
      position: 7,
      status: 'in-consultation',
      assignedNurse: 4
    }
  ]);

  const [showAddDialog, setShowAddDialog] = useState(false);
  const [showAssignDialog, setShowAssignDialog] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [showNurseSheet, setShowNurseSheet] = useState(false);
  const [showActionsSheet, setShowActionsSheet] = useState(false);
  const [newPatient, setNewPatient] = useState({
    name: '',
    phone: '',
    triageLevel: '3' as '1' | '2' | '3'
  });
  const [notification, setNotification] = useState<string | null>(null);

  const getTriageColor = (level: 1 | 2 | 3) => {
    switch (level) {
      case 1: return 'bg-red-500';
      case 2: return 'bg-orange-500';
      case 3: return 'bg-blue-500';
    }
  };

  const getTriageLabel = (level: 1 | 2 | 3) => {
    switch (level) {
      case 1: return 'Critical';
      case 2: return 'Urgent';
      case 3: return 'Routine';
    }
  };

  const getTriageIcon = (level: 1 | 2 | 3) => {
    switch (level) {
      case 1: return '🔴'; // Red circle
      case 2: return '🟠'; // Orange circle
      case 3: return '🔵'; // Blue circle
    }
  };

  const getTriageBadgeColor = (level: 1 | 2 | 3) => {
    switch (level) {
      case 1: return 'bg-red-100 text-red-800 border-red-300';
      case 2: return 'bg-orange-100 text-orange-800 border-orange-300';
      case 3: return 'bg-blue-100 text-blue-800 border-blue-300';
    }
  };

  const getNurseStatusColor = (status: Nurse['status']) => {
    switch (status) {
      case 'available': return 'bg-green-100 text-green-800 border-green-300';
      case 'busy': return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'break': return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const getNurseStatusIcon = (status: Nurse['status']) => {
    switch (status) {
      case 'available': return '✓'; // Checkmark
      case 'busy': return '◉'; // Filled circle
      case 'break': return '⏸'; // Pause
    }
  };

  const assignPatientToNurse = (nurseId: number) => {
    if (!selectedPatient) return;

    const nurse = nurses.find(n => n.id === nurseId);
    if (!nurse || nurse.status !== 'available') return;

    setPatients(prev => prev.map(p => 
      p.id === selectedPatient.id 
        ? { ...p, status: 'called' as const, assignedNurse: nurseId }
        : p
    ));

    setNurses(prev => prev.map(n => 
      n.id === nurseId 
        ? { ...n, status: 'busy' as const, currentPatient: selectedPatient }
        : n
    ));

    showNotification(`📱 SMS sent to ${selectedPatient.name}: "Please come to ${nurse.room}. ${nurse.name} will see you."`);
    setShowAssignDialog(false);
    setSelectedPatient(null);
  };

  const callNextPatient = () => {
    const availableNurses = nurses.filter(n => n.status === 'available');
    if (availableNurses.length === 0) {
      showNotification('⚠️ No nurses available. Please wait for a nurse to become free.');
      return;
    }

    const waitingPatients = patients.filter(p => p.status === 'waiting');
    if (waitingPatients.length === 0) return;

    const sortedPatients = [...waitingPatients].sort((a, b) => {
      if (a.triageLevel !== b.triageLevel) {
        return a.triageLevel - b.triageLevel;
      }
      return a.checkInTime.getTime() - b.checkInTime.getTime();
    });

    const nextPatient = sortedPatients[0];
    const nurse = availableNurses[0];

    setPatients(prev => prev.map(p => 
      p.id === nextPatient.id 
        ? { ...p, status: 'called' as const, assignedNurse: nurse.id }
        : p
    ));

    setNurses(prev => prev.map(n => 
      n.id === nurse.id 
        ? { ...n, status: 'busy' as const, currentPatient: nextPatient }
        : n
    ));

    showNotification(`📱 SMS sent to ${nextPatient.name}: "Please come to ${nurse.room}. ${nurse.name} will see you."`);
    setShowActionsSheet(false);
  };

  const markAsSeen = (patientId: number) => {
    const patient = patients.find(p => p.id === patientId);
    if (!patient) return;

    setPatients(prev => prev.map(p => 
      p.id === patientId 
        ? { ...p, status: 'seen' as const }
        : p
    ));

    if (patient.assignedNurse) {
      setNurses(prev => prev.map(n => 
        n.id === patient.assignedNurse 
          ? { 
              ...n, 
              status: 'available' as const, 
              currentPatient: undefined,
              patientsSeenToday: n.patientsSeenToday + 1
            }
          : n
      ));
    }

    showNotification(`✅ ${patient.name} marked as seen. Nurse is now available.`);
  };

  const addPatient = () => {
    if (!newPatient.name || !newPatient.phone) return;

    const triageLevel = parseInt(newPatient.triageLevel) as 1 | 2 | 3;
    
    const waitingAhead = patients.filter(p => 
      p.status === 'waiting' && 
      (p.triageLevel < triageLevel || 
       (p.triageLevel === triageLevel && p.checkInTime < new Date()))
    ).length;
    
    const estimatedWaitMinutes = waitingAhead * 10;

    const patient: Patient = {
      id: Date.now(),
      name: newPatient.name,
      phone: newPatient.phone,
      triageLevel,
      checkInTime: new Date(),
      position: patients.length + 1,
      status: 'waiting',
      estimatedWaitMinutes
    };

    setPatients(prev => [...prev, patient]);
    showNotification(`📱 SMS sent to ${patient.name}: "You are in the queue (${getTriageLabel(triageLevel)} priority). Estimated wait: ${estimatedWaitMinutes} minutes."`);
    
    setNewPatient({ name: '', phone: '', triageLevel: '3' });
    setShowAddDialog(false);
  };

  const showNotification = (message: string) => {
    setNotification(message);
    setTimeout(() => setNotification(null), 5000);
  };

  const waitingCount = patients.filter(p => p.status === 'waiting').length;
  const inConsultationCount = patients.filter(p => p.status === 'in-consultation').length;
  const calledCount = patients.filter(p => p.status === 'called').length;
  const seenCount = patients.filter(p => p.status === 'seen').length;
  const criticalCount = patients.filter(p => p.status === 'waiting' && p.triageLevel === 1).length;
  const availableNurseCount = nurses.filter(n => n.status === 'available').length;

  const waitingPatients = patients
    .filter(p => p.status === 'waiting')
    .sort((a, b) => {
      if (a.triageLevel !== b.triageLevel) {
        return a.triageLevel - b.triageLevel;
      }
      return a.checkInTime.getTime() - b.checkInTime.getTime();
    });

  const inConsultationPatients = patients.filter(p => p.status === 'in-consultation');
  const calledPatients = patients.filter(p => p.status === 'called');
  const seenPatients = patients.filter(p => p.status === 'seen');

  const formatWaitTime = (checkInTime: Date) => {
    const minutes = Math.floor((Date.now() - checkInTime.getTime()) / 60000);
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    
    if (hours > 0) {
      return `${hours}h ${mins}m`;
    }
    return `${mins}m`;
  };

  const avgWaitTime = waitingPatients.length > 0 
    ? Math.round(waitingPatients.reduce((sum, p) => sum + (Date.now() - p.checkInTime.getTime()), 0) / waitingPatients.length / 60000)
    : 0;

  // Nurse Panel Component
  const NursePanel = () => (
    <div className="space-y-3">
      {nurses.map(nurse => (
        <motion.div
          key={nurse.id}
          whileHover={{ scale: 1.02 }}
          className={`relative overflow-hidden p-4 rounded-lg border-2 transition-all ${
            nurse.status === 'available' 
              ? 'bg-green-50 border-green-300 hover:border-green-400 hover:shadow-md' 
              : nurse.status === 'busy'
              ? 'bg-white border-gray-200 hover:border-gray-300 hover:shadow-md'
              : 'bg-gray-50 border-gray-200'
          }`}
        >
          {/* Status indicator dot */}
          <div className={`absolute top-4 right-4 w-3 h-3 rounded-full ${
            nurse.status === 'available' ? 'bg-green-500 animate-pulse shadow-lg shadow-green-300' : 
            nurse.status === 'busy' ? 'bg-blue-500 shadow-lg shadow-blue-300' : 'bg-gray-400'
          }`}></div>
          
          <div className="flex items-start gap-3">
            <div className={`w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 ${
              nurse.status === 'available' 
                ? 'bg-green-500 shadow-md' 
                : nurse.status === 'busy'
                ? 'bg-blue-500 shadow-md'
                : 'bg-gray-400'
            }`}>
              <Stethoscope className="w-6 h-6 text-white" />
            </div>
            
            <div className="flex-1">
              <div className="flex items-center justify-between mb-2">
                <p className="text-base text-gray-900">{nurse.name}</p>
                <Badge className={`${getNurseStatusColor(nurse.status)} border`}>
                  <span className="mr-1">{getNurseStatusIcon(nurse.status)}</span>
                  {nurse.status}
                </Badge>
              </div>
              <p className="text-sm text-gray-600 mb-3">{nurse.room}</p>
              
              {nurse.status === 'busy' && (
                <div className="mt-3 pt-3 border-t border-gray-200">
                  <p className="text-xs text-gray-500 mb-1">Now treating:</p>
                  <p className="text-sm text-gray-900">{patients.find(p => p.assignedNurse === nurse.id)?.name}</p>
                </div>
              )}
              
              <div className="mt-3 pt-3 border-t border-gray-200 flex items-center justify-between">
                <span className="text-sm text-gray-600">Today</span>
                <span className="text-base text-gray-900">{nurse.patientsSeenToday} patients</span>
              </div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );

  // Actions Panel Component
  const ActionsPanel = () => (
    <div className="space-y-4">
      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
        <Button
          onClick={callNextPatient}
          disabled={waitingCount === 0 || availableNurseCount === 0}
          className="w-full h-24 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 shadow-md hover:shadow-lg transition-all"
        >
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-lg bg-white/20 flex items-center justify-center">
              <Bell className="w-7 h-7 text-white" />
            </div>
            <div className="text-left">
              <p className="text-base text-white">Call Next Patient</p>
              <p className="text-sm text-white/80">Auto-assign to nurse</p>
            </div>
            <ArrowRight className="w-6 h-6 text-white/70 ml-auto" />
          </div>
        </Button>
      </motion.div>

      <div className="p-4 rounded-lg border-2 border-blue-200 bg-blue-50">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center shadow-sm">
            <Users className="w-5 h-5 text-white" />
          </div>
          <p className="text-base text-gray-900">Next in Queue</p>
        </div>
        
        {waitingPatients.length > 0 ? (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-base text-gray-900">{waitingPatients[0].name}</p>
              <Badge className={`${getTriageBadgeColor(waitingPatients[0].triageLevel)} border text-sm`}>
                <span className="mr-1">{getTriageIcon(waitingPatients[0].triageLevel)}</span>
                {getTriageLabel(waitingPatients[0].triageLevel)}
              </Badge>
            </div>
            <div className="flex items-center justify-between text-sm text-gray-600">
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                Waiting {formatWaitTime(waitingPatients[0].checkInTime)}
              </span>
            </div>
            {availableNurseCount > 0 && (
              <div className="mt-3 pt-3 border-t border-blue-200">
                <p className="text-sm text-green-700 flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4" />
                  Will assign to: {nurses.find(n => n.status === 'available')?.name}
                </p>
              </div>
            )}
          </div>
        ) : (
          <p className="text-sm text-gray-500 italic text-center py-2">No patients waiting</p>
        )}
      </div>

      <div className="p-4 rounded-lg border-2 border-gray-200 bg-white">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-lg bg-gray-700 flex items-center justify-center shadow-sm">
            <AlertCircle className="w-5 h-5 text-white" />
          </div>
          <p className="text-base text-gray-900">Triage Guide</p>
        </div>
        
        <div className="space-y-3">
          <div className="p-3 rounded-lg bg-red-50 border-2 border-red-200">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-4 h-4 rounded-full bg-red-500 shadow-sm"></div>
              <p className="text-sm text-red-900">🔴 Critical - Act Now</p>
            </div>
            <p className="text-sm text-red-700 leading-relaxed">Severe bleeding, unconscious, can't breathe, chest pain</p>
          </div>

          <div className="p-3 rounded-lg bg-orange-50 border-2 border-orange-200">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-4 h-4 rounded-full bg-orange-500 shadow-sm"></div>
              <p className="text-sm text-orange-900">🟠 Urgent - See Soon</p>
            </div>
            <p className="text-sm text-orange-700 leading-relaxed">High fever, bad pain, vomiting, injury</p>
          </div>

          <div className="p-3 rounded-lg bg-blue-50 border-2 border-blue-200">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-4 h-4 rounded-full bg-blue-500 shadow-sm"></div>
              <p className="text-sm text-blue-900">🔵 Routine - Normal Wait</p>
            </div>
            <p className="text-sm text-blue-700 leading-relaxed">Minor issues, check-ups, medicine refills</p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center shadow-md">
                <Activity className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-lg sm:text-xl text-gray-900">Clinic Queue System</h1>
                <p className="text-sm text-gray-600 hidden sm:block">Triage & Patient Management</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              {/* Mobile Nurse Status Button */}
              <Sheet open={showNurseSheet} onOpenChange={setShowNurseSheet}>
                <SheetTrigger asChild>
                  <Button variant="outline" size="sm" className="lg:hidden">
                    <Users className="w-4 h-4" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-80">
                  <SheetHeader>
                    <SheetTitle>Nurse Status</SheetTitle>
                    <SheetDescription>See who is available</SheetDescription>
                  </SheetHeader>
                  <div className="mt-6">
                    <NursePanel />
                  </div>
                </SheetContent>
              </Sheet>

              {/* Mobile Actions Button */}
              <Sheet open={showActionsSheet} onOpenChange={setShowActionsSheet}>
                <SheetTrigger asChild>
                  <Button variant="outline" size="sm" className="lg:hidden">
                    <Menu className="w-4 h-4" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-80">
                  <SheetHeader>
                    <SheetTitle>Actions</SheetTitle>
                    <SheetDescription>Call patients & view guides</SheetDescription>
                  </SheetHeader>
                  <div className="mt-6">
                    <ActionsPanel />
                  </div>
                </SheetContent>
              </Sheet>

              {/* Add Patient Button */}
              <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
                <DialogTrigger asChild>
                  <Button size="sm" className="bg-blue-600 hover:bg-blue-700 shadow-sm">
                    <UserPlus className="w-4 h-4 sm:mr-2" />
                    <span className="hidden sm:inline">Add Patient</span>
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md">
                  <DialogHeader>
                    <DialogTitle>Add New Patient</DialogTitle>
                    <DialogDescription>
                      Enter patient details
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4 py-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Patient Name</Label>
                      <Input
                        id="name"
                        placeholder="e.g., Maria Santos"
                        value={newPatient.name}
                        onChange={(e) => setNewPatient(prev => ({ ...prev, name: e.target.value }))}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        placeholder="+250 788 123 456"
                        value={newPatient.phone}
                        onChange={(e) => setNewPatient(prev => ({ ...prev, phone: e.target.value }))}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="triage">How Urgent?</Label>
                      <Select 
                        value={newPatient.triageLevel} 
                        onValueChange={(value) => setNewPatient(prev => ({ ...prev, triageLevel: value as '1' | '2' | '3' }))}
                      >
                        <SelectTrigger id="triage">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">
                            <div className="flex items-center gap-2">
                              <div className="w-4 h-4 rounded-full bg-red-500"></div>
                              <span>🔴 Critical - Act Now</span>
                            </div>
                          </SelectItem>
                          <SelectItem value="2">
                            <div className="flex items-center gap-2">
                              <div className="w-4 h-4 rounded-full bg-orange-500"></div>
                              <span>🟠 Urgent - See Soon</span>
                            </div>
                          </SelectItem>
                          <SelectItem value="3">
                            <div className="flex items-center gap-2">
                              <div className="w-4 h-4 rounded-full bg-blue-500"></div>
                              <span>🔵 Routine - Normal</span>
                            </div>
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Button variant="outline" onClick={() => setShowAddDialog(false)} className="flex-1">
                      Cancel
                    </Button>
                    <Button onClick={addPatient} className="flex-1 bg-blue-600 hover:bg-blue-700">
                      Add & Send SMS
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </div>
      </header>

      {/* Notification Toast */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: -50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -50, scale: 0.95 }}
            className="fixed top-20 sm:top-24 left-4 right-4 sm:left-auto sm:right-4 z-50 sm:max-w-md"
          >
            <Alert className="bg-blue-50 border-blue-300 shadow-lg">
              <Bell className="h-4 w-4 text-blue-600" />
              <AlertDescription className="text-blue-900 text-sm">
                {notification}
              </AlertDescription>
            </Alert>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Assign Patient Dialog */}
      <Dialog open={showAssignDialog} onOpenChange={setShowAssignDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Choose Nurse</DialogTitle>
            <DialogDescription>
              Pick a nurse for {selectedPatient?.name}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3 py-4">
            {nurses.filter(n => n.status === 'available').length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <AlertTriangle className="w-12 h-12 mx-auto mb-3 opacity-30" />
                <p className="text-base">No nurses available</p>
                <p className="text-sm mt-1">Wait for a nurse to finish</p>
              </div>
            ) : (
              nurses.filter(n => n.status === 'available').map(nurse => (
                <motion.button
                  key={nurse.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => assignPatientToNurse(nurse.id)}
                  className="w-full p-4 rounded-lg border-2 border-gray-200 hover:border-blue-500 bg-white hover:bg-blue-50 transition-all text-left"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-lg bg-green-500 flex items-center justify-center shadow-sm">
                        <Stethoscope className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="text-base text-gray-900">{nurse.name}</p>
                        <p className="text-sm text-gray-600">{nurse.room}</p>
                      </div>
                    </div>
                    <ArrowRight className="w-5 h-5 text-blue-600" />
                  </div>
                </motion.button>
              ))
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Stats Overview - Responsive Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          <Card className="border-blue-200 hover:shadow-md transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-2xl text-gray-900">{waitingCount}</p>
                  <p className="text-sm text-gray-600">Waiting</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-indigo-200 hover:shadow-md transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-lg bg-indigo-100 flex items-center justify-center flex-shrink-0">
                  <Stethoscope className="w-6 h-6 text-indigo-600" />
                </div>
                <div>
                  <p className="text-2xl text-gray-900">{inConsultationCount}</p>
                  <p className="text-sm text-gray-600">Seeing</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-green-200 hover:shadow-md transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="text-2xl text-gray-900">{seenCount}</p>
                  <p className="text-sm text-gray-600">Done</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className={`${criticalCount > 0 ? 'border-red-300 bg-red-50' : 'border-gray-200'} hover:shadow-md transition-shadow`}>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 ${criticalCount > 0 ? 'bg-red-500 shadow-md' : 'bg-gray-100'}`}>
                  <AlertCircle className={`w-6 h-6 ${criticalCount > 0 ? 'text-white' : 'text-gray-400'}`} />
                </div>
                <div>
                  <p className={`text-2xl ${criticalCount > 0 ? 'text-red-600' : 'text-gray-900'}`}>{criticalCount}</p>
                  <p className="text-sm text-gray-600">Critical</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className={`${availableNurseCount === 0 ? 'border-orange-300 bg-orange-50' : 'border-green-200'} hover:shadow-md transition-shadow`}>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 ${availableNurseCount === 0 ? 'bg-orange-500 shadow-md' : 'bg-green-100'}`}>
                  <UserCheck className={`w-6 h-6 ${availableNurseCount === 0 ? 'text-white' : 'text-green-600'}`} />
                </div>
                <div>
                  <p className={`text-2xl ${availableNurseCount === 0 ? 'text-orange-600' : 'text-gray-900'}`}>{availableNurseCount}/{nurses.length}</p>
                  <p className="text-sm text-gray-600">Free</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-gray-200 hover:shadow-md transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-gray-600" />
                </div>
                <div>
                  <p className="text-2xl text-gray-900">{avgWaitTime}</p>
                  <p className="text-sm text-gray-600">Min Wait</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Critical Alert - Premium Design */}
        {criticalCount > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative"
          >
            {/* Animated pulsing background glow */}
            <motion.div
              animate={{ 
                opacity: [0.4, 0.6, 0.4],
                scale: [1, 1.02, 1]
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute inset-0 bg-red-200 rounded-xl blur-sm"
            />
            
            {/* Main alert card */}
            <div className="relative bg-gradient-to-r from-red-50 to-red-100 border-2 border-red-300 rounded-xl shadow-lg overflow-hidden">
              {/* Decorative accent bar */}
              <div className="absolute left-0 top-0 bottom-0 w-2 bg-gradient-to-b from-red-500 to-red-600" />
              
              <div className="p-5 sm:p-6">
                <div className="flex items-start gap-4 sm:gap-5">
                  {/* Animated icon */}
                  <motion.div
                    animate={{ 
                      rotate: [0, -5, 5, -5, 0],
                      scale: [1, 1.05, 1]
                    }}
                    transition={{ 
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                    className="flex-shrink-0"
                  >
                    <div className="relative">
                      {/* Icon glow effect */}
                      <div className="absolute inset-0 bg-red-400 rounded-xl blur-md opacity-50" />
                      <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-gradient-to-br from-red-500 to-red-600 flex items-center justify-center shadow-lg">
                        <AlertTriangle className="h-7 w-7 sm:h-8 sm:w-8 text-white drop-shadow-md" />
                      </div>
                    </div>
                  </motion.div>
                  
                  {/* Content */}
                  <div className="flex-1 min-w-0 pt-1">
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <h3 className="text-xl sm:text-2xl text-red-900">
                        <span className="inline-block mr-2">🔴</span>
                        <span className="inline-block mr-2">{criticalCount}</span>
                        Critical Patient{criticalCount > 1 ? 's' : ''} Need Help Now!
                      </h3>
                      {/* Pulsing badge */}
                      <motion.div
                        animate={{ 
                          scale: [1, 1.1, 1],
                          opacity: [1, 0.8, 1]
                        }}
                        transition={{ 
                          duration: 1.5,
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                      >
                        <Badge className="bg-red-600 text-white border-0 shadow-md text-sm whitespace-nowrap">
                          URGENT
                        </Badge>
                      </motion.div>
                    </div>
                    
                    <p className="text-base sm:text-lg text-red-800 leading-relaxed">
                      These patients must be seen <span className="font-semibold">immediately</span>. Call them first.
                    </p>
                    
                    {/* Action button */}
                    <div className="mt-4 flex items-center gap-3">
                      <Button
                        onClick={callNextPatient}
                        disabled={availableNurseCount === 0}
                        className="bg-red-600 hover:bg-red-700 text-white shadow-md hover:shadow-lg disabled:opacity-50"
                        size="sm"
                      >
                        <Bell className="w-4 h-4 mr-2" />
                        Call Critical Patient Now
                      </Button>
                      {availableNurseCount === 0 && (
                        <span className="text-sm text-red-700 flex items-center gap-1">
                          <AlertCircle className="w-4 h-4" />
                          No nurses free
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Subtle pattern overlay */}
              <div className="absolute inset-0 opacity-5 pointer-events-none">
                <div className="absolute inset-0" style={{
                  backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 10px, currentColor 10px, currentColor 20px)',
                  color: '#991b1b'
                }} />
              </div>
            </div>
          </motion.div>
        )}

        {/* Main 3-Column Layout - Responsive */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column - Nurse Status (Desktop Only) */}
          <div className="hidden lg:block lg:col-span-3">
            <Card className="shadow-sm border-gray-200">
              <CardHeader className="pb-4 border-b space-y-1">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Users className="w-5 h-5 text-blue-600" />
                  Nurses
                </CardTitle>
                <CardDescription className="text-sm">Who is free to see patients</CardDescription>
              </CardHeader>
              <CardContent className="pt-4">
                <NursePanel />
              </CardContent>
            </Card>
          </div>

          {/* Center Column - Queue List (Full width on mobile) */}
          <div className="lg:col-span-6">
            <Card className="shadow-sm border-gray-200">
              <CardHeader className="pb-4 border-b space-y-1">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Activity className="w-5 h-5 text-blue-600" />
                  Patient Queue
                </CardTitle>
                <CardDescription className="text-sm">Sorted by urgency and wait time</CardDescription>
              </CardHeader>
              <CardContent className="pt-4">
                <Tabs defaultValue="waiting" className="w-full">
                  <TabsList className="grid w-full grid-cols-4 mb-4 h-11">
                    <TabsTrigger value="waiting" className="text-sm">
                      <span className="hidden sm:inline">Waiting</span>
                      <span className="sm:hidden">Wait</span> ({waitingCount})
                    </TabsTrigger>
                    <TabsTrigger value="called" className="text-sm">
                      <span className="hidden sm:inline">Called</span>
                      <span className="sm:hidden">Call</span> ({calledCount})
                    </TabsTrigger>
                    <TabsTrigger value="in-consultation" className="text-sm">
                      <span className="hidden sm:inline">Seeing</span>
                      <span className="sm:hidden">See</span> ({inConsultationCount})
                    </TabsTrigger>
                    <TabsTrigger value="seen" className="text-sm">
                      Done ({seenCount})
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="waiting" className="space-y-3">
                    {waitingPatients.length === 0 ? (
                      <div className="text-center py-16 text-gray-500">
                        <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-3">
                          <Users className="w-8 h-8 text-gray-400" />
                        </div>
                        <p className="text-base">No patients waiting</p>
                        <p className="text-sm mt-1 text-gray-400">Queue is empty</p>
                      </div>
                    ) : (
                      waitingPatients.map((patient, index) => (
                        <motion.div
                          key={patient.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.05 }}
                          whileHover={{ scale: 1.01 }}
                          className={`p-4 rounded-lg border-2 transition-all ${
                            index === 0 
                              ? 'bg-blue-50 border-blue-300 shadow-sm' 
                              : 'bg-white border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            <div className={`w-12 h-12 rounded-lg ${getTriageColor(patient.triageLevel)} flex items-center justify-center text-white flex-shrink-0 shadow-sm`}>
                              <span className="text-lg">{index + 1}</span>
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-2 flex-wrap">
                                <p className="text-base text-gray-900">{patient.name}</p>
                                <Badge className={`${getTriageBadgeColor(patient.triageLevel)} border`}>
                                  <span className="mr-1">{getTriageIcon(patient.triageLevel)}</span>
                                  {getTriageLabel(patient.triageLevel)}
                                </Badge>
                                {index === 0 && (
                                  <Badge className="bg-blue-600 text-white border-0">Next</Badge>
                                )}
                              </div>
                              <div className="flex items-center gap-3 text-sm text-gray-600 flex-wrap">
                                <span className="flex items-center gap-1">
                                  <Clock className="w-4 h-4" />
                                  Waiting {formatWaitTime(patient.checkInTime)}
                                </span>
                                {patient.estimatedWaitMinutes !== undefined && (
                                  <span className="flex items-center gap-1 text-blue-600">
                                    <TrendingUp className="w-4 h-4" />
                                    ~{patient.estimatedWaitMinutes}min
                                  </span>
                                )}
                              </div>
                            </div>
                            <Button
                              onClick={() => {
                                setSelectedPatient(patient);
                                setShowAssignDialog(true);
                              }}
                              size="sm"
                              variant="outline"
                              disabled={availableNurseCount === 0}
                              className="text-sm h-10 px-4"
                            >
                              Assign
                            </Button>
                          </div>
                        </motion.div>
                      ))
                    )}
                  </TabsContent>

                  <TabsContent value="called" className="space-y-3">
                    {calledPatients.length === 0 ? (
                      <div className="text-center py-16 text-gray-500">
                        <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-3">
                          <Bell className="w-8 h-8 text-gray-400" />
                        </div>
                        <p className="text-base">No patients called</p>
                      </div>
                    ) : (
                      calledPatients.map((patient) => {
                        const assignedNurse = nurses.find(n => n.id === patient.assignedNurse);
                        return (
                          <motion.div 
                            key={patient.id}
                            whileHover={{ scale: 1.01 }}
                            className="p-4 rounded-lg border-2 border-orange-200 bg-orange-50 transition-all"
                          >
                            <div className="flex items-start justify-between gap-3">
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-2">
                                  <p className="text-base text-gray-900">{patient.name}</p>
                                  <Badge className={`${getTriageBadgeColor(patient.triageLevel)} border`}>
                                    <span className="mr-1">{getTriageIcon(patient.triageLevel)}</span>
                                    {getTriageLabel(patient.triageLevel)}
                                  </Badge>
                                </div>
                                {assignedNurse && (
                                  <p className="text-sm text-orange-700 flex items-center gap-1">
                                    <Stethoscope className="w-4 h-4" />
                                    {assignedNurse.room} - {assignedNurse.name}
                                  </p>
                                )}
                              </div>
                              <Button 
                                onClick={() => {
                                  setPatients(prev => prev.map(p => 
                                    p.id === patient.id 
                                      ? { ...p, status: 'in-consultation' as const }
                                      : p
                                  ));
                                  showNotification(`${patient.name} consultation started`);
                                }}
                                size="sm"
                                className="bg-indigo-600 hover:bg-indigo-700 text-sm h-10 px-4"
                              >
                                Start
                              </Button>
                            </div>
                          </motion.div>
                        );
                      })
                    )}
                  </TabsContent>

                  <TabsContent value="in-consultation" className="space-y-3">
                    {inConsultationPatients.length === 0 ? (
                      <div className="text-center py-16 text-gray-500">
                        <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-3">
                          <Stethoscope className="w-8 h-8 text-gray-400" />
                        </div>
                        <p className="text-base">No one being seen now</p>
                      </div>
                    ) : (
                      inConsultationPatients.map((patient) => {
                        const assignedNurse = nurses.find(n => n.id === patient.assignedNurse);
                        return (
                          <motion.div 
                            key={patient.id}
                            whileHover={{ scale: 1.01 }}
                            className="p-4 rounded-lg border-2 border-indigo-200 bg-indigo-50 transition-all"
                          >
                            <div className="flex items-start justify-between gap-3">
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-2">
                                  <p className="text-base text-gray-900">{patient.name}</p>
                                  <Badge className={`${getTriageBadgeColor(patient.triageLevel)} border`}>
                                    <span className="mr-1">{getTriageIcon(patient.triageLevel)}</span>
                                    {getTriageLabel(patient.triageLevel)}
                                  </Badge>
                                  <Badge className="bg-indigo-600 text-white border-0">Seeing Now</Badge>
                                </div>
                                {assignedNurse && (
                                  <p className="text-sm text-indigo-700 flex items-center gap-1">
                                    <Stethoscope className="w-4 h-4" />
                                    {assignedNurse.name} • {assignedNurse.room}
                                  </p>
                                )}
                              </div>
                              <Button 
                                onClick={() => markAsSeen(patient.id)}
                                size="sm"
                                className="bg-green-600 hover:bg-green-700 text-sm h-10 px-4"
                              >
                                <CheckCircle2 className="w-4 h-4 mr-1" />
                                Done
                              </Button>
                            </div>
                          </motion.div>
                        );
                      })
                    )}
                  </TabsContent>

                  <TabsContent value="seen" className="space-y-3">
                    {seenPatients.length === 0 ? (
                      <div className="text-center py-16 text-gray-500">
                        <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-3">
                          <CheckCircle2 className="w-8 h-8 text-gray-400" />
                        </div>
                        <p className="text-base">No patients seen today</p>
                      </div>
                    ) : (
                      seenPatients.map((patient) => (
                        <motion.div 
                          key={patient.id}
                          whileHover={{ scale: 1.005 }}
                          className="p-4 rounded-lg border border-gray-200 bg-white transition-all"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center flex-shrink-0">
                              <CheckCircle2 className="w-5 h-5 text-green-600" />
                            </div>
                            <p className="text-base text-gray-900 flex-1">{patient.name}</p>
                            <Badge className={`${getTriageBadgeColor(patient.triageLevel)} border`}>
                              <span className="mr-1">{getTriageIcon(patient.triageLevel)}</span>
                              {getTriageLabel(patient.triageLevel)}
                            </Badge>
                          </div>
                        </motion.div>
                      ))
                    )}
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Quick Actions (Desktop Only) */}
          <div className="hidden lg:block lg:col-span-3">
            <Card className="shadow-sm border-gray-200">
              <CardHeader className="pb-4 border-b space-y-1">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Zap className="w-5 h-5 text-blue-600" />
                  Actions
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-4">
                <ActionsPanel />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
