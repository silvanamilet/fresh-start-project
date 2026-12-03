import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
import { acessoLiberado } from "@/lib/conteudo-prosperando";

export const Route = createFileRoute("/_authenticated")({
  ssr: false,
  beforeLoad: async () => {
    const { data, error } = await supabase.auth.getUser();
    if (error || !data.user) throw redirect({ to: "/" });
    if (!acessoLiberado(data.user.email)) {
      await supabase.auth.signOut();
      throw redirect({ to: "/", search: { bloqueado: "1" } as never });
    }
    return { user: data.user };
  },
  component: () => <Outlet />,
});
