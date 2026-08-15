import { request, ApiResponse } from "./client";
import { Course, ScheduleItem, TestResult } from "../types";

export interface CourseCreatePayload {
  titre: string;
  description?: string;
  moduleId: string;
  type: "cours" | "document" | "devoir";
  content?: string;
  formation?: string;
  audience?: "module" | "groupe" | "apprenants";
  groupe?: string;
  studentIds?: string[];
  files?: any[]; // CourseFile metadata
  publie?: boolean;
}

/** Liste ou filtre les cours. */
export async function apiGetCourses(): Promise<ApiResponse<Course[]>> {
  return request("/courses", "GET");
}

/** Publie ou met à jour un cours. */
export async function apiCreateCourse(payload: CourseCreatePayload): Promise<ApiResponse<Course>> {
  return request("/courses", "POST", payload);
}

/** Récupère le planning hebdomadaire. */
export async function apiGetSchedule(): Promise<ApiResponse<ScheduleItem[]>> {
  return request("/schedule", "GET");
}

/** Soumet un test d'évaluation. */
export async function apiSubmitTest(testId: string, answers: Record<string, string>): Promise<ApiResponse<TestResult>> {
  return request(`/tests/${testId}/submit`, "POST", { answers });
}
