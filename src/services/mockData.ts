import { v4 as uuidv4 } from 'uuid';
import { Lead, Account, Contact, Opportunity, User, Notification } from '../models/CRMModels';
import type { OpportunityStage, LeadStatus } from '../models/CRMModels';

const firstNames = ['Carlos', 'Maria', 'Juan', 'Ana', 'Luis', 'Sofia', 'Pedro', 'Laura', 'Diego', 'Carmen'];
const lastNames = ['Gomez', 'Rodriguez', 'Lopez', 'Perez', 'Martinez', 'Garcia', 'Sanchez', 'Diaz', 'Torres', 'Ramirez'];
const companies = ['TechCorp', 'InnovaSolutions', 'GlobalNet', 'DataSystems', 'FutureWorks', 'AlphaSoft', 'BetaLabs', 'OmegaTech', 'ZetaCorp', 'CloudServices'];
const industries = ['Tecnología', 'Finanzas', 'Salud', 'Educación', 'Manufactura'];

function getRandomItem<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function getRandomInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function generateMockData() {
  const accounts: Account[] = [];
  const contacts: Contact[] = [];
  const opportunities: Opportunity[] = [];
  const leads: Lead[] = [];
  const notifications: Notification[] = [];

  // Generate Current User
  const currentUser = new User(uuidv4(), 'Sales Manager', 'manager@nexuscrm.com', 'Sales Manager', '+1 555 123 4567', 'Ventas Globales');

  // Generate 5 Accounts
  for (let i = 0; i < 5; i++) {
    accounts.push(new Account(uuidv4(), `${getRandomItem(companies)} ${i}`, getRandomItem(industries)));
  }

  // Generate 10 Contacts linked to Accounts
  for (let i = 0; i < 10; i++) {
    const account = getRandomItem(accounts);
    const name = `${getRandomItem(firstNames)} ${getRandomItem(lastNames)}`;
    contacts.push(new Contact(uuidv4(), name, `${name.replace(' ', '.').toLowerCase()}@${account.nombreEmpresa.toLowerCase().replace(' ', '')}.com`, account.id));
  }

  // Generate 15 Opportunities
  const stages: OpportunityStage[] = ['Prospección', 'Propuesta', 'Negociación', 'Ganada', 'Perdida'];
  for (let i = 0; i < 15; i++) {
    const account = getRandomItem(accounts);
    const stage = getRandomItem(stages);
    opportunities.push(new Opportunity(uuidv4(), `Licencias - ${account.nombreEmpresa}`, getRandomInt(1000, 50000), stage, account.id));
  }

  // Generate 20 Leads
  const leadStatuses: LeadStatus[] = ['Nuevo', 'Contactado', 'Calificado'];
  for (let i = 0; i < 20; i++) {
    const name = `${getRandomItem(firstNames)} ${getRandomItem(lastNames)}`;
    const company = `${getRandomItem(companies)} Inc.`;
    const status = getRandomItem(leadStatuses);
    leads.push(new Lead(uuidv4(), name, company, `${name.replace(' ', '.').toLowerCase()}@${company.toLowerCase().replace(' ', '')}.com`, status));
  }

  // Generate 5 Notifications
  notifications.push(new Notification(uuidv4(), 'Nueva oportunidad', 'Se ha asignado una nueva oportunidad a tu nombre.', 'Info', new Date(Date.now() - 1000 * 60 * 30), false));
  notifications.push(new Notification(uuidv4(), 'Meta alcanzada', '¡Felicidades! Has alcanzado tu meta mensual de ventas.', 'Success', new Date(Date.now() - 1000 * 60 * 60 * 2), true));
  notifications.push(new Notification(uuidv4(), 'Contrato por expirar', 'El contrato con DataSystems está próximo a vencer.', 'Warning', new Date(Date.now() - 1000 * 60 * 60 * 24), false));
  notifications.push(new Notification(uuidv4(), 'Error de sincronización', 'No se pudo sincronizar el calendario.', 'Error', new Date(Date.now() - 1000 * 60 * 60 * 48), true));

  return { currentUser, accounts, contacts, opportunities, leads, notifications };
}
