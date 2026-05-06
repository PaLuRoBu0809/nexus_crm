import { createContext, useContext, useState, useEffect } from 'react';
import { Lead, Account, Contact, Opportunity, User, Notification } from '../models/CRMModels';
import type { OpportunityStage } from '../models/CRMModels';
import { generateMockData } from '../services/mockData';

interface CRMContextType {
  currentUser: User | null;
  updateCurrentUser: (user: Partial<User>) => void;
  notifications: Notification[];
  markNotificationAsRead: (id: string) => void;
  leads: Lead[];
  accounts: Account[];
  contacts: Contact[];
  opportunities: Opportunity[];
  convertLead: (leadId: string) => void;
  updateOpportunityStage: (oppId: string, newStage: OpportunityStage) => void;
  totalRevenue: number;
  pipelineTotal: number;
  winRate: number;
}

const CRMContext = createContext<CRMContextType | undefined>(undefined);

export const CRMProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [opportunities, setOpportunities] = useState<Opportunity[]>([]);

  useEffect(() => {
    const data = generateMockData();
    setCurrentUser(data.currentUser);
    setNotifications(data.notifications);
    setLeads(data.leads);
    setAccounts(data.accounts);
    setContacts(data.contacts);
    setOpportunities(data.opportunities);
  }, []);

  const updateCurrentUser = (userUpdates: Partial<User>) => {
    if (currentUser) {
      setCurrentUser({ ...currentUser, ...userUpdates } as User);
    }
  };

  const markNotificationAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, leida: true } : n));
  };

  const convertLead = (leadId: string) => {
    const leadToConvert = leads.find(l => l.id === leadId);
    if (leadToConvert && leadToConvert.estado === 'Calificado') {
      const { account, contact, opportunity } = leadToConvert.convertir();
      
      setAccounts(prev => [...prev, account]);
      setContacts(prev => [...prev, contact]);
      setOpportunities(prev => [...prev, opportunity]);
      
      // Remove lead
      setLeads(prev => prev.filter(l => l.id !== leadId));
    }
  };

  const updateOpportunityStage = (oppId: string, newStage: OpportunityStage) => {
    setOpportunities(prev => 
      prev.map(opp => opp.id === oppId ? { ...opp, etapa: newStage } : opp)
    );
  };

  // Calculate KPIs
  const wonOpportunities = opportunities.filter(o => o.etapa === 'Ganada');
  const closedOpportunities = opportunities.filter(o => o.etapa === 'Ganada' || o.etapa === 'Perdida');
  
  const totalRevenue = wonOpportunities.reduce((sum, opp) => sum + opp.monto, 0);
  const pipelineTotal = opportunities.filter(o => o.etapa !== 'Ganada' && o.etapa !== 'Perdida').reduce((sum, opp) => sum + opp.monto, 0);
  const winRate = closedOpportunities.length > 0 ? (wonOpportunities.length / closedOpportunities.length) * 100 : 0;

  return (
    <CRMContext.Provider value={{
      currentUser,
      updateCurrentUser,
      notifications,
      markNotificationAsRead,
      leads,
      accounts,
      contacts,
      opportunities,
      convertLead,
      updateOpportunityStage,
      totalRevenue,
      pipelineTotal,
      winRate
    }}>
      {children}
    </CRMContext.Provider>
  );
};

export const useCRM = () => {
  const context = useContext(CRMContext);
  if (context === undefined) {
    throw new Error('useCRM must be used within a CRMProvider');
  }
  return context;
};
