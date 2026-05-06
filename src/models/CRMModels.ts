import { v4 as uuidv4 } from 'uuid';

export class Account {
  id: string;
  nombreEmpresa: string;
  industria: string;

  constructor(id: string, nombreEmpresa: string, industria: string) {
    this.id = id;
    this.nombreEmpresa = nombreEmpresa;
    this.industria = industria;
  }
}

export class Contact {
  id: string;
  nombre: string;
  email: string;
  accountId: string;

  constructor(id: string, nombre: string, email: string, accountId: string) {
    this.id = id;
    this.nombre = nombre;
    this.email = email;
    this.accountId = accountId;
  }
}

export type OpportunityStage = 'Prospección' | 'Propuesta' | 'Negociación' | 'Ganada' | 'Perdida';

export class Opportunity {
  id: string;
  nombreDelTrato: string;
  monto: number;
  etapa: OpportunityStage;
  accountId: string;

  constructor(id: string, nombreDelTrato: string, monto: number, etapa: OpportunityStage, accountId: string) {
    this.id = id;
    this.nombreDelTrato = nombreDelTrato;
    this.monto = monto;
    this.etapa = etapa;
    this.accountId = accountId;
  }
}

export type LeadStatus = 'Nuevo' | 'Contactado' | 'Calificado';

export class Lead {
  id: string;
  nombre: string;
  empresa: string;
  email: string;
  estado: LeadStatus;

  constructor(id: string, nombre: string, empresa: string, email: string, estado: LeadStatus) {
    this.id = id;
    this.nombre = nombre;
    this.empresa = empresa;
    this.email = email;
    this.estado = estado;
  }

  convertir(): { account: Account, contact: Contact, opportunity: Opportunity } {
    const account = new Account(uuidv4(), this.empresa, 'Tecnología');
    const contact = new Contact(uuidv4(), this.nombre, this.email, account.id);
    const opportunity = new Opportunity(uuidv4(), `Trato - ${this.empresa}`, 10000, 'Prospección', account.id);
    return { account, contact, opportunity };
  }
}

export type UserRole = 'Admin' | 'Sales Manager' | 'Sales Rep';

export class User {
  id: string;
  nombre: string;
  email: string;
  rol: UserRole;
  telefono: string;
  departamento: string;

  constructor(id: string, nombre: string, email: string, rol: UserRole, telefono: string, departamento: string) {
    this.id = id;
    this.nombre = nombre;
    this.email = email;
    this.rol = rol;
    this.telefono = telefono;
    this.departamento = departamento;
  }
}

export type NotificationType = 'Info' | 'Success' | 'Warning' | 'Error';

export class Notification {
  id: string;
  titulo: string;
  mensaje: string;
  tipo: NotificationType;
  fecha: Date;
  leida: boolean;

  constructor(id: string, titulo: string, mensaje: string, tipo: NotificationType, fecha: Date = new Date(), leida: boolean = false) {
    this.id = id;
    this.titulo = titulo;
    this.mensaje = mensaje;
    this.tipo = tipo;
    this.fecha = fecha;
    this.leida = leida;
  }
}
