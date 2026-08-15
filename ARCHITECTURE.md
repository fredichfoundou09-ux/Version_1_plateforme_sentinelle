# Architecture SENTINELLES NUMÉRIQUES (Supabase-first)

## Principe
- Le frontend existant (pages, design, parcours) est conservé.
- `localStorage` devient un mode de secours/transition.
- Supabase devient la source de vérité : Auth, PostgreSQL, Storage, Realtime.

## Flux Auth
1. `Login.tsx`
2. `AuthContext.login()` / `bootstrap()`
3. `supabase.auth.signInWithPassword()` ou bootstrap first admin
4. `profiles.role`
5. Redirection espace selon rôle réel (jamais selon le sélecteur UI)

## Couches frontend
```text
Page UI
  → Hook (useStudents/useFormations/useEnia/useAuth)
    → Service (src/lib/supabase/*)
      → Supabase JS
        → Auth / Postgres RLS / Storage
```

## Backend data
- Migrations SQL : `supabase/migrations/`
- Edge Function sensible : `supabase/functions/create-user`
- Pas de secret service_role dans le navigateur

## Déploiement
- GitHub → Vercel (frontend)
- Supabase (Auth/DB/Storage)
