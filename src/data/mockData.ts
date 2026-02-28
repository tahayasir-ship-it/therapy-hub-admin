export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: string;
  email: string;
  goal: string;
  riskLevel: "Low" | "Medium" | "High";
  status: "Active" | "Inactive";
  lastAssessment: string;
  assignedDoctor: string;
  stressScore: number;
  anxietyScore: number;
  depressionScore: number;
}

export interface Doctor {
  id: string;
  name: string;
  specialization: string;
  email: string;
  phone: string;
  status: "Active" | "Inactive" | "Pending";
  patientsCount: number;
  avgResponseTime: string;
  rating: number;
  availability: string;
}

export interface MCQuestion {
  id: string;
  question: string;
  category: "Stress" | "Anxiety" | "Depression";
  options: { text: string; value: number }[];
}

export interface ChatMessage {
  id: string;
  patientName: string;
  doctorName: string;
  message: string;
  sender: "patient" | "doctor";
  timestamp: string;
  flagged: boolean;
}

export interface Appointment {
  id: string;
  patientName: string;
  doctorName: string;
  date: string;
  status: "Pending" | "Confirmed" | "Completed" | "Cancelled";
}

export const mockPatients: Patient[] = [
  { id: "P001", name: "Sarah Johnson", age: 28, gender: "Female", email: "sarah@email.com", goal: "Manage Anxiety", riskLevel: "Medium", status: "Active", lastAssessment: "2026-02-25", assignedDoctor: "Dr. Emily Chen", stressScore: 5, anxietyScore: 8, depressionScore: 3 },
  { id: "P002", name: "Michael Torres", age: 35, gender: "Male", email: "michael@email.com", goal: "Overcome Depression", riskLevel: "High", status: "Active", lastAssessment: "2026-02-27", assignedDoctor: "Dr. James Wilson", stressScore: 9, anxietyScore: 7, depressionScore: 12 },
  { id: "P003", name: "Aisha Patel", age: 22, gender: "Female", email: "aisha@email.com", goal: "Stress Management", riskLevel: "Low", status: "Active", lastAssessment: "2026-02-20", assignedDoctor: "Dr. Emily Chen", stressScore: 3, anxietyScore: 2, depressionScore: 1 },
  { id: "P004", name: "David Kim", age: 41, gender: "Male", email: "david@email.com", goal: "Work-Life Balance", riskLevel: "Medium", status: "Inactive", lastAssessment: "2026-02-10", assignedDoctor: "Dr. Maria Santos", stressScore: 7, anxietyScore: 5, depressionScore: 4 },
  { id: "P005", name: "Emma Williams", age: 30, gender: "Female", email: "emma@email.com", goal: "Grief Counseling", riskLevel: "High", status: "Active", lastAssessment: "2026-02-28", assignedDoctor: "Dr. James Wilson", stressScore: 11, anxietyScore: 9, depressionScore: 14 },
  { id: "P006", name: "Carlos Rivera", age: 26, gender: "Male", email: "carlos@email.com", goal: "Social Anxiety", riskLevel: "Low", status: "Active", lastAssessment: "2026-02-22", assignedDoctor: "Dr. Maria Santos", stressScore: 2, anxietyScore: 4, depressionScore: 1 },
];

export const mockDoctors: Doctor[] = [
  { id: "D001", name: "Dr. Emily Chen", specialization: "Cognitive Behavioral Therapy", email: "emily@smarttherapy.com", phone: "+1 555-0101", status: "Active", patientsCount: 12, avgResponseTime: "15 min", rating: 4.8, availability: "Mon–Fri, 9AM–5PM" },
  { id: "D002", name: "Dr. James Wilson", specialization: "Trauma & PTSD", email: "james@smarttherapy.com", phone: "+1 555-0102", status: "Active", patientsCount: 8, avgResponseTime: "22 min", rating: 4.6, availability: "Mon–Thu, 10AM–6PM" },
  { id: "D003", name: "Dr. Maria Santos", specialization: "Stress & Anxiety", email: "maria@smarttherapy.com", phone: "+1 555-0103", status: "Active", patientsCount: 10, avgResponseTime: "12 min", rating: 4.9, availability: "Tue–Sat, 8AM–4PM" },
  { id: "D004", name: "Dr. Robert Lee", specialization: "Depression & Mood Disorders", email: "robert@smarttherapy.com", phone: "+1 555-0104", status: "Pending", patientsCount: 0, avgResponseTime: "—", rating: 0, availability: "Pending Approval" },
];

export const mockMCQs: MCQuestion[] = [
  { id: "Q001", question: "Over the last 2 weeks, how often have you felt nervous, anxious, or on edge?", category: "Anxiety", options: [{ text: "Not at all", value: 0 }, { text: "Several days", value: 1 }, { text: "More than half the days", value: 2 }, { text: "Nearly every day", value: 3 }] },
  { id: "Q002", question: "Over the last 2 weeks, how often have you felt down, depressed, or hopeless?", category: "Depression", options: [{ text: "Not at all", value: 0 }, { text: "Several days", value: 1 }, { text: "More than half the days", value: 2 }, { text: "Nearly every day", value: 3 }] },
  { id: "Q003", question: "How often have you been bothered by feeling overwhelmed by daily responsibilities?", category: "Stress", options: [{ text: "Not at all", value: 0 }, { text: "Several days", value: 1 }, { text: "More than half the days", value: 2 }, { text: "Nearly every day", value: 3 }] },
  { id: "Q004", question: "How often have you had trouble relaxing?", category: "Anxiety", options: [{ text: "Not at all", value: 0 }, { text: "Several days", value: 1 }, { text: "More than half the days", value: 2 }, { text: "Nearly every day", value: 3 }] },
  { id: "Q005", question: "How often have you felt little interest or pleasure in doing things?", category: "Depression", options: [{ text: "Not at all", value: 0 }, { text: "Several days", value: 1 }, { text: "More than half the days", value: 2 }, { text: "Nearly every day", value: 3 }] },
];

export const mockChats: ChatMessage[] = [
  { id: "C001", patientName: "Sarah Johnson", doctorName: "Dr. Emily Chen", message: "I've been feeling very anxious about my upcoming presentation.", sender: "patient", timestamp: "2026-02-28 10:15", flagged: false },
  { id: "C002", patientName: "Sarah Johnson", doctorName: "Dr. Emily Chen", message: "That's completely understandable. Let's work through some coping strategies together.", sender: "doctor", timestamp: "2026-02-28 10:18", flagged: false },
  { id: "C003", patientName: "Michael Torres", doctorName: "Dr. James Wilson", message: "I haven't been able to sleep for days. Everything feels hopeless.", sender: "patient", timestamp: "2026-02-28 09:30", flagged: true },
  { id: "C004", patientName: "Michael Torres", doctorName: "Dr. James Wilson", message: "I hear you, Michael. Your feelings are valid. Can we schedule an emergency session today?", sender: "doctor", timestamp: "2026-02-28 09:32", flagged: false },
  { id: "C005", patientName: "Emma Williams", doctorName: "Dr. James Wilson", message: "The grief feels unbearable today. I don't know how to cope.", sender: "patient", timestamp: "2026-02-28 11:00", flagged: true },
  { id: "C006", patientName: "Aisha Patel", doctorName: "Dr. Emily Chen", message: "The breathing exercises really helped this week!", sender: "patient", timestamp: "2026-02-27 15:45", flagged: false },
];

export const mockAppointments: Appointment[] = [
  { id: "A001", patientName: "Sarah Johnson", doctorName: "Dr. Emily Chen", date: "2026-03-01", status: "Confirmed" },
  { id: "A002", patientName: "Michael Torres", doctorName: "Dr. James Wilson", date: "2026-02-28", status: "Pending" },
  { id: "A003", patientName: "Aisha Patel", doctorName: "Dr. Emily Chen", date: "2026-02-27", status: "Completed" },
  { id: "A004", patientName: "David Kim", doctorName: "Dr. Maria Santos", date: "2026-02-26", status: "Cancelled" },
  { id: "A005", patientName: "Emma Williams", doctorName: "Dr. James Wilson", date: "2026-03-02", status: "Pending" },
  { id: "A006", patientName: "Carlos Rivera", doctorName: "Dr. Maria Santos", date: "2026-02-28", status: "Confirmed" },
];

export const scoringRanges = {
  low: { min: 0, max: 5, label: "Low" as const },
  medium: { min: 6, max: 10, label: "Medium" as const },
  high: { min: 11, max: 999, label: "High" as const },
};

export const getRiskLevel = (score: number): "Low" | "Medium" | "High" => {
  if (score <= scoringRanges.low.max) return "Low";
  if (score <= scoringRanges.medium.max) return "Medium";
  return "High";
};
