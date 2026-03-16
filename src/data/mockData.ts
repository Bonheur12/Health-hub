import doctor1 from "@/assets/doctor-1.jpg";
import doctor2 from "@/assets/doctor-2.jpg";
import doctor3 from "@/assets/doctor-3.jpg";
import doctor4 from "@/assets/doctor-4.jpg";

export const doctors = [
  { id: "1", name: "Dr. Aris Thorne", specialization: "Cardiologist", rating: 4.9, experience: "14 years", hospital: "City Heart Center", image: doctor1, bio: "Board-certified cardiologist specializing in interventional cardiology and heart failure management.", available: ["9:00 AM", "10:30 AM", "2:00 PM", "3:30 PM"], license: "MC-2847593" },
  { id: "2", name: "Dr. Sarah Chen", specialization: "Dermatologist", rating: 4.8, experience: "10 years", hospital: "Skin & Wellness Clinic", image: doctor2, bio: "Expert in cosmetic and medical dermatology with a focus on skin cancer prevention.", available: ["8:00 AM", "11:00 AM", "1:00 PM", "4:00 PM"], license: "MC-3948271" },
  { id: "3", name: "Dr. Marcus Webb", specialization: "Neurologist", rating: 4.7, experience: "18 years", hospital: "NeuroHealth Institute", image: doctor3, bio: "Specializes in movement disorders, epilepsy, and neurodegenerative diseases.", available: ["9:30 AM", "11:30 AM", "2:30 PM"], license: "MC-1827364" },
  { id: "4", name: "Dr. Mei Lin", specialization: "Pediatrician", rating: 4.9, experience: "12 years", hospital: "Children's Care Hospital", image: doctor4, bio: "Passionate about child health with expertise in developmental pediatrics.", available: ["8:30 AM", "10:00 AM", "1:30 PM", "3:00 PM"], license: "MC-5739284" },
  { id: "5", name: "Dr. James Rivera", specialization: "Orthopedic Surgeon", rating: 4.6, experience: "20 years", hospital: "Metro Orthopedics", image: doctor1, bio: "Expert in joint replacement surgery and sports medicine.", available: ["10:00 AM", "2:00 PM", "4:30 PM"], license: "MC-6284917" },
  { id: "6", name: "Dr. Priya Sharma", specialization: "General Physician", rating: 4.8, experience: "8 years", hospital: "Community Health Center", image: doctor2, bio: "Focuses on preventive care and chronic disease management.", available: ["9:00 AM", "11:00 AM", "3:00 PM", "5:00 PM"], license: "MC-7391825" },
];

export const specializations = [
  "All",
  "Cardiologist",
  "Dermatologist",
  "Neurologist",
  "Pediatrician",
  "Orthopedic Surgeon",
  "General Physician",
];

export const appointments = [
  { id: "1", doctorName: "Dr. Aris Thorne", doctorImage: doctor1, specialization: "Cardiologist", date: "2026-03-18", time: "2:30 PM", status: "approved" as const, reason: "Annual heart checkup" },
  { id: "2", doctorName: "Dr. Sarah Chen", doctorImage: doctor2, specialization: "Dermatologist", date: "2026-03-20", time: "11:00 AM", status: "pending" as const, reason: "Skin rash consultation" },
  { id: "3", doctorName: "Dr. Marcus Webb", doctorImage: doctor3, specialization: "Neurologist", date: "2026-03-10", time: "9:30 AM", status: "completed" as const, reason: "Migraine follow-up" },
  { id: "4", doctorName: "Dr. Mei Lin", doctorImage: doctor4, specialization: "Pediatrician", date: "2026-03-05", time: "1:30 PM", status: "cancelled" as const, reason: "Child vaccination" },
];

export const chatMessages = [
  { id: "1", sender: "doctor", text: "Hello! How are you feeling today?", time: "10:00 AM", avatar: doctor1 },
  { id: "2", sender: "patient", text: "Hi Doctor, I've been experiencing some chest pain lately.", time: "10:02 AM", avatar: "" },
  { id: "3", sender: "doctor", text: "I see. Can you describe the pain? Is it sharp or dull? How long does it last?", time: "10:03 AM", avatar: doctor1 },
  { id: "4", sender: "patient", text: "It's a dull ache that comes and goes. Usually lasts about 5-10 minutes.", time: "10:05 AM", avatar: "" },
  { id: "5", sender: "doctor", text: "Thank you for sharing that. Based on your description, I'd like to schedule an ECG test. In the meantime, please avoid strenuous activities.", time: "10:07 AM", avatar: doctor1 },
];

export const testimonials = [
  { name: "Emily Johnson", text: "The booking process was incredibly smooth. I found a cardiologist and had an appointment within 24 hours!", rating: 5 },
  { name: "Michael Torres", text: "Secure messaging with my doctor has been a game-changer. I can get quick answers without a full visit.", rating: 5 },
  { name: "Aisha Patel", text: "As a busy mom, being able to book pediatric appointments online has saved me so much time.", rating: 4 },
];
