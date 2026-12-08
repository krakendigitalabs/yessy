"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useAuthStore } from "@/store/authStore";

export default function GatewayPage() {
  const { user, profile, loading } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;

    if (!user) {
      router.replace("/login");
      return;
    }

    if (profile) {
      if (profile.role === "admin") {
        router.replace("/dashboard");
      } else if (profile.role === "ally") {
        router.replace("/portal");
      } else {
        router.replace("/");
      }
    }
  }, [user, profile, loading, router]);

  const handleLogout = async () => {
    await signOut(auth);
    router.replace("/login");
  };

  if (!loading && user && !profile) {
    return (
      <div className="min-h-screen bg-kraken-black flex flex-col items-center justify-center p-8">
        <div className="bg-kraken-dark border border-red-500/50 p-8 rounded-xl max-w-lg w-full text-center">
          <h2 className="text-2xl font-bold text-red-500 mb-4">
            Perfil no encontrado en Firestore
          </h2>
          <p className="text-kraken-muted mb-6">
            Iniciaste sesión correctamente con{" "}
            <strong className="text-white">{user.email}</strong>, pero no existe un
            documento en la colección{" "}
            <code className="text-kraken-gold bg-black px-2 py-1 rounded">
              allies
            </code>{" "}
            que coincida con tu UID actual.
          </p>
          <div className="bg-black p-4 rounded-lg border border-kraken-gray mb-6">
            <p className="text-sm text-kraken-muted mb-2">
              Tu UID exacto de Firebase Auth es:
            </p>
            <code className="text-xl font-mono text-kraken-gold break-all select-all">
              {user.uid}
            </code>
          </div>
          <ol className="text-sm text-kraken-muted text-left mb-6 list-decimal pl-5 space-y-1">
            <li>Copia el UID dorado de arriba.</li>
            <li>Ve a Firestore en Firebase Console.</li>
            <li>Crea o actualiza tu documento en <code>allies</code> usando ese UID como ID.</li>
            <li>Agrega los campos: <code>role</code> (&quot;admin&quot;), <code>plan</code> (&quot;kraken&quot;), <code>email</code> y <code>isActive</code> (true).</li>
            <li>Recarga esta página.</li>
          </ol>

          <div className="flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="bg-kraken-gold text-kraken-black px-4 py-2 rounded-lg text-sm font-bold hover:brightness-110 transition-all cursor-pointer"
            >
              Recargar
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="border border-kraken-gray px-4 py-2 rounded-lg text-sm text-kraken-muted hover:text-white hover:border-kraken-gold/40 transition-colors cursor-pointer"
            >
              Cambiar cuenta
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-kraken-black flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-8 h-8 border-2 border-kraken-gold border-t-transparent rounded-full animate-spin" />
        <p className="animate-pulse text-kraken-gold tracking-[0.2em] uppercase text-sm">
          Enrutando al sector correspondiente...
        </p>
      </div>
    </div>
  );
}