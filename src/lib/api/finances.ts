import { request, ApiResponse } from "./client";
import { Invoice, Payment, TeacherHour, TeacherPayment } from "../types";

export interface PaymentCreatePayload {
  studentId: string;
  invoiceId?: string;
  type: "inscription" | "formation";
  libelle?: string;
  montant: number;
  mode: string;
  observation?: string;
}

export interface InvoiceCreatePayload {
  studentId: string;
  type: "inscription" | "formation";
  libelle: string;
  montant: number;
  dueDate?: string;
}

/** Crée une facture (créance). */
export async function apiCreateInvoice(payload: InvoiceCreatePayload): Promise<ApiResponse<Invoice>> {
  return request("/invoices", "POST", payload);
}

/** Enregistre une transaction de paiement. */
export async function apiCreatePayment(payload: PaymentCreatePayload): Promise<ApiResponse<Payment>> {
  return request("/payments", "POST", payload);
}

/** Valide des heures de cours pour un enseignant. */
export async function apiValidateHours(payload: { scheduleId: string; teacherId: string; moduleId: string; date: string; heureDebut: string; heureFin: string; heures: number }): Promise<ApiResponse<TeacherHour>> {
  return request("/teacher-hours", "POST", payload);
}

/** Enregistre un versement à un enseignant. */
export async function apiCreateTeacherPayment(payload: { teacherId: string; montant: number; mode: string; observation?: string }): Promise<ApiResponse<TeacherPayment>> {
  return request("/teacher-payments", "POST", payload);
}
