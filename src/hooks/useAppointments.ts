import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";

export interface Appointment {
  id: string;
  patient_id: string;
  doctor_id: string;
  date: string;
  time: string;
  reason: string;
  status: "pending" | "approved" | "completed" | "cancelled";
  notes: string;
  created_at: string;
  updated_at: string;
  // Joined data
  doctor_profile?: { full_name: string; specialization: string | null; avatar_url: string | null };
  patient_profile?: { full_name: string; avatar_url: string | null };
}

export function useAppointments() {
  const { user, role } = useAuth();
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ["appointments", user?.id],
    queryFn: async () => {
      if (!user) return [];

      const { data, error } = await supabase
        .from("appointments")
        .select("*")
        .order("date", { ascending: false });

      if (error) throw error;

      // Fetch profiles for all unique doctor/patient IDs
      const doctorIds = [...new Set((data || []).map((a: any) => a.doctor_id))];
      const patientIds = [...new Set((data || []).map((a: any) => a.patient_id))];
      const allIds = [...new Set([...doctorIds, ...patientIds])];

      const { data: profiles } = await supabase
        .from("profiles")
        .select("user_id, full_name, specialization, avatar_url")
        .in("user_id", allIds);

      const profileMap = new Map((profiles || []).map((p: any) => [p.user_id, p]));

      return (data || []).map((a: any) => ({
        ...a,
        doctor_profile: profileMap.get(a.doctor_id) || { full_name: "Unknown Doctor", specialization: null, avatar_url: null },
        patient_profile: profileMap.get(a.patient_id) || { full_name: "Unknown Patient", avatar_url: null },
      })) as Appointment[];
    },
    enabled: !!user,
  });

  const createAppointment = useMutation({
    mutationFn: async (data: { doctor_id: string; date: string; time: string; reason: string }) => {
      if (!user) throw new Error("Not authenticated");
      const { error } = await supabase.from("appointments").insert({
        patient_id: user.id,
        doctor_id: data.doctor_id,
        date: data.date,
        time: data.time,
        reason: data.reason,
      });
      if (error) throw error;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["appointments"] }),
  });

  const updateStatus = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      const { error } = await supabase
        .from("appointments")
        .update({ status })
        .eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["appointments"] }),
  });

  return { appointments: query.data || [], isLoading: query.isLoading, createAppointment, updateStatus };
}
