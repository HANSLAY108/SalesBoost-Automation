import { useEffect, useState, useRef } from "react";
import { supabase } from "@/lib/supabase";
import { User } from "@supabase/supabase-js";
import { useRouter } from "next/navigation";

export function useAuth(redirectOnFail = true) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const checkingRef = useRef(false);

  useEffect(() => {
    if (checkingRef.current) return;
    checkingRef.current = true;

    const checkUser = async () => {
      try {
        const { data: { session }, error } = await supabase.auth.getSession();
        
        if (error || !session) {
          if (redirectOnFail) router.push("/login");
          setUser(null);
        } else {
          setUser(session.user);
        }
      } catch (err) {
        console.error("Auth Hook Error:", err);
      } finally {
        setLoading(false);
        checkingRef.current = false;
      }
    };

    checkUser();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      if (!session && redirectOnFail) router.push("/login");
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [router, redirectOnFail]);

  return { user, loading };
}
