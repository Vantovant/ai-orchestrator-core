DROP POLICY IF EXISTS "Anyone can validate invites" ON public.invites;
DROP POLICY IF EXISTS "Service insert ai_call_log" ON public.ai_call_log;
DROP POLICY IF EXISTS "Signed-in users read snapshots" ON public.market_price_snapshots;

GRANT ALL ON public.invites TO service_role;
GRANT ALL ON public.ai_call_log TO service_role;
GRANT ALL ON public.market_price_snapshots TO service_role;