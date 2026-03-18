import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export interface Doctor {
  user_id: string;
  full_name: string;
  specialization: string | null;
  hospital: string | null;
  avatar_url: string | null;
  bio: string | null;
  experience_years: number | null;
  license_number: string | null;
  phone: string | null;
  email: string;
}

export function useDoctors() {
  return useQuery({
    queryKey: ["doctors"],
    queryFn: async () => {
      // Get all users with doctor role
      const { data: roles, error: rolesError } = await supabase
        .from("user_roles")
        .select("user_id")
        .eq("role", "doctor");

      if (rolesError) throw rolesError;
      if (!roles?.length) return [];

      const doctorIds = roles.map((r: any) => r.user_id);

      const { data: profiles, error } = await supabase
        .from("profiles")
        .select("*")
        .in("user_id", doctorIds);

      if (error) throw error;
      return (profiles || []) as Doctor[];
    },
  });
}
