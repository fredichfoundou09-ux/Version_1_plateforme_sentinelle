import { request, ApiResponse } from "./client";
import { Student, PreRegistration } from "../types";

export interface StudentCreatePayload {
  nom: string;
  prenom: string;
  dateNaissance?: string;
  sexe: "M" | "F";
  telephone: string;
  whatsapp: string;
  email?: string;
  adresse?: string;
  niveau?: string;
  formationId: string;
  modules: string[];
  groupe?: string;
  photo?: string;
}

export interface StudentCreateResult {
  student: Student;
  username: string;
  tempPassword?: string;
}

/** Liste tous les apprenants. */
export async function apiGetStudents(): Promise<ApiResponse<Student[]>> {
  return request("/students", "GET");
}

/** Récupère la fiche détaillée d'un apprenant avec factures et paiements. */
export async function apiGetStudent(id: string): Promise<ApiResponse<Student>> {
  return request(`/students/${id}`, "GET");
}

/** Crée un apprenant avec facturation automatique. */
export async function apiCreateStudent(payload: StudentCreatePayload): Promise<ApiResponse<StudentCreateResult>> {
  return request("/students", "POST", payload);
}

/** Met à jour la fiche d'un apprenant. */
export async function apiUpdateStudent(id: string, payload: Partial<Student>): Promise<ApiResponse<Student>> {
  return request(`/students/${id}`, "PUT", payload);
}

/** Liste les pré-inscriptions. */
export async function apiGetRegistrations(): Promise<ApiResponse<PreRegistration[]>> {
  return request("/registrations", "GET");
}
