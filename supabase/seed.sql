-- Dati di prova per lo sviluppo locale.
--
-- Supabase carica questo file in automatico dopo le migrazioni, a ogni
-- `supabase start` su un database nuovo e a ogni `supabase db reset`.
-- Non va mai eseguito su un database remoto.
--
-- Utenti (password per tutti: Password-Test-123):
--   utente.a@test.local  Utente A  owner dello spazio condiviso "Casa"
--   utente.b@test.local  Utente B  member di "Casa"
--   utente.c@test.local  Utente C  viewer di "Casa"
--
-- Le date sono relative al giorno del reset (ultimi tre mesi), così i dati
-- restano sempre recenti. Tutte le scritture passano dalle stesse tabelle e
-- RPC usate dall'app, con l'identità dell'utente che le compie: RLS, trigger e
-- vincoli si applicano come nell'uso reale.

do $seed$
declare
  ua constant uuid := '5eed0000-0000-4000-8000-00000000000a';
  ub constant uuid := '5eed0000-0000-4000-8000-00000000000b';
  uc constant uuid := '5eed0000-0000-4000-8000-00000000000c';
  pw constant text := 'Password-Test-123';
  sa uuid; sb uuid; sc uuid; sh uuid;
  -- conti
  a_cc uuid; a_carta uuid; a_risp uuid; a_cash uuid; a_titoli uuid;
  b_cc uuid; c_cc uuid;
  -- investimenti e piani
  etf uuid; dl uuid;
  -- categorie dello spazio personale di A
  c_stip uuid; c_affitto uuid; c_luce uuid; c_gas uuid; c_internet uuid; c_rifiuti uuid;
  c_assic_casa uuid; c_spesa uuid; c_rist uuid; c_asporto uuid; c_carb uuid; c_bollo uuid;
  c_farmaci uuid; c_palestra uuid; c_abbon uuid; c_abbigl uuid; c_interessi uuid;
  -- categorie di B e C
  b_stip uuid; b_spesa uuid; b_rist uuid; b_mezzi uuid; c2_stip uuid; c2_spesa uuid;
  -- categorie dello spazio condiviso
  h_spesa uuid; h_luce uuid; h_internet uuid; h_rist uuid; h_manut uuid;
  m int; base date; next_salary date;
begin
  if exists (select 1 from auth.users where email = 'utente.a@test.local') then
    raise notice 'Dati di prova già presenti: nessuna modifica.';
    return;
  end if;

  -- 1. Utenti con accesso email/password già confermato.
  --    Il trigger handle_new_user crea profilo e spazio personale.
  insert into auth.users (
    instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
    raw_app_meta_data, raw_user_meta_data, created_at, updated_at,
    confirmation_token, recovery_token, email_change_token_new, email_change
  )
  select '00000000-0000-0000-0000-000000000000', u.id, 'authenticated', 'authenticated', u.email,
         extensions.crypt(pw, extensions.gen_salt('bf')), now(),
         '{"provider":"email","providers":["email"]}'::jsonb,
         jsonb_build_object('display_name', u.display_name), now(), now(),
         '', '', '', ''
  from (values
    (ua, 'utente.a@test.local', 'Utente A'),
    (ub, 'utente.b@test.local', 'Utente B'),
    (uc, 'utente.c@test.local', 'Utente C')
  ) as u(id, email, display_name);

  insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
  select u.id::text, u.id,
         jsonb_build_object('sub', u.id::text, 'email', u.email, 'email_verified', true),
         'email', now(), now(), now()
  from auth.users u
  where u.id in (ua, ub, uc);

  select id into sa from public.spaces where created_by = ua and kind = 'personal';
  select id into sb from public.spaces where created_by = ub and kind = 'personal';
  select id into sc from public.spaces where created_by = uc and kind = 'personal';
  if sa is null or sb is null or sc is null then
    raise exception 'Seed: spazi personali non creati';
  end if;

  -- 2. Categorie predefinite (create in automatico con ogni spazio).
  select c.id into c_stip from public.categories c join public.categories p on p.id = c.parent_id
    where c.space_id = sa and p.name = 'Lavoro' and c.name = 'Stipendio';
  select c.id into c_affitto from public.categories c join public.categories p on p.id = c.parent_id
    where c.space_id = sa and p.name = 'Casa' and c.name = 'Affitto';
  select c.id into c_assic_casa from public.categories c join public.categories p on p.id = c.parent_id
    where c.space_id = sa and p.name = 'Casa' and c.name = 'Assicurazione casa';
  select c.id into c_luce from public.categories c join public.categories p on p.id = c.parent_id
    where c.space_id = sa and p.name = 'Utenze' and c.name = 'Luce';
  select c.id into c_gas from public.categories c join public.categories p on p.id = c.parent_id
    where c.space_id = sa and p.name = 'Utenze' and c.name = 'Gas';
  select c.id into c_internet from public.categories c join public.categories p on p.id = c.parent_id
    where c.space_id = sa and p.name = 'Utenze' and c.name = 'Internet e telefono';
  select c.id into c_rifiuti from public.categories c join public.categories p on p.id = c.parent_id
    where c.space_id = sa and p.name = 'Utenze' and c.name = 'Rifiuti';
  select c.id into c_spesa from public.categories c join public.categories p on p.id = c.parent_id
    where c.space_id = sa and p.name = 'Alimentazione' and c.name = 'Spesa alimentare';
  select c.id into c_rist from public.categories c join public.categories p on p.id = c.parent_id
    where c.space_id = sa and p.name = 'Alimentazione' and c.name = 'Ristoranti e bar';
  select c.id into c_asporto from public.categories c join public.categories p on p.id = c.parent_id
    where c.space_id = sa and p.name = 'Alimentazione' and c.name = 'Asporto e consegne';
  select c.id into c_carb from public.categories c join public.categories p on p.id = c.parent_id
    where c.space_id = sa and p.name = 'Trasporti' and c.name = 'Carburante';
  select c.id into c_bollo from public.categories c join public.categories p on p.id = c.parent_id
    where c.space_id = sa and p.name = 'Trasporti' and c.name = 'Assicurazione e bollo';
  select c.id into c_farmaci from public.categories c join public.categories p on p.id = c.parent_id
    where c.space_id = sa and p.name = 'Salute' and c.name = 'Farmaci';
  select c.id into c_palestra from public.categories c join public.categories p on p.id = c.parent_id
    where c.space_id = sa and p.name = 'Tempo libero' and c.name = 'Sport e palestra';
  select c.id into c_abbon from public.categories c join public.categories p on p.id = c.parent_id
    where c.space_id = sa and p.name = 'Tempo libero' and c.name = 'Abbonamenti digitali';
  select c.id into c_abbigl from public.categories c join public.categories p on p.id = c.parent_id
    where c.space_id = sa and p.name = 'Cura personale e abbigliamento' and c.name = 'Abbigliamento e calzature';
  select c.id into c_interessi from public.categories c join public.categories p on p.id = c.parent_id
    where c.space_id = sa and p.name = 'Rendite' and c.name = 'Interessi';

  select c.id into b_stip from public.categories c join public.categories p on p.id = c.parent_id
    where c.space_id = sb and p.name = 'Lavoro' and c.name = 'Stipendio';
  select c.id into b_spesa from public.categories c join public.categories p on p.id = c.parent_id
    where c.space_id = sb and p.name = 'Alimentazione' and c.name = 'Spesa alimentare';
  select c.id into b_rist from public.categories c join public.categories p on p.id = c.parent_id
    where c.space_id = sb and p.name = 'Alimentazione' and c.name = 'Ristoranti e bar';
  select c.id into b_mezzi from public.categories c join public.categories p on p.id = c.parent_id
    where c.space_id = sb and p.name = 'Trasporti' and c.name = 'Mezzi pubblici';
  select c.id into c2_stip from public.categories c join public.categories p on p.id = c.parent_id
    where c.space_id = sc and p.name = 'Lavoro' and c.name = 'Stipendio';
  select c.id into c2_spesa from public.categories c join public.categories p on p.id = c.parent_id
    where c.space_id = sc and p.name = 'Alimentazione' and c.name = 'Spesa alimentare';

  if num_nulls(c_stip, c_affitto, c_assic_casa, c_luce, c_gas, c_internet, c_rifiuti, c_spesa,
               c_rist, c_asporto, c_carb, c_bollo, c_farmaci, c_palestra, c_abbon, c_abbigl,
               c_interessi, b_stip, b_spesa, b_rist, b_mezzi, c2_stip, c2_spesa) > 0 then
    raise exception 'Seed: categorie predefinite non trovate (tassonomia cambiata?)';
  end if;

  -- 3. Utente A: conti, movimenti, trasferimenti, investimenti, debiti, ricorrenze, scadenze.
  perform set_config('request.jwt.claims',
    json_build_object('sub', ua, 'role', 'authenticated', 'email', 'utente.a@test.local')::text, true);
  execute 'set local role authenticated';

  insert into public.accounts (space_id, name, type, currency, initial_balance_cents, opened_on)
  values (sa, 'Conto corrente', 'checking', 'EUR', 350000, current_date - 120)
  returning id into a_cc;
  insert into public.accounts (space_id, name, type, currency, initial_balance_cents, opened_on)
  values (sa, 'Carta di credito', 'card', 'EUR', 0, current_date - 120)
  returning id into a_carta;
  insert into public.accounts (space_id, name, type, currency, initial_balance_cents, opened_on)
  values (sa, 'Conto deposito', 'savings', 'EUR', 800000, current_date - 120)
  returning id into a_risp;
  insert into public.accounts (space_id, name, type, currency, initial_balance_cents, opened_on)
  values (sa, 'Contanti', 'cash', 'EUR', 15000, current_date - 120)
  returning id into a_cash;
  insert into public.accounts (space_id, name, type, currency, initial_balance_cents, opened_on)
  values (sa, 'Conto titoli', 'brokerage', 'EUR', 0, current_date - 120)
  returning id into a_titoli;

  insert into public.investments (space_id, name, type, ticker, currency, invested_amount_cents, current_value_cents, valuation_date)
  values (sa, 'ETF Azionario Globale', 'etf', 'VWCE', 'EUR', 0, 0, current_date)
  returning id into etf;
  insert into public.investments (space_id, name, type, currency, invested_amount_cents, current_value_cents, valuation_date, notes)
  values (sa, 'Fondo pensione', 'fund', 'EUR', 520000, 561800, current_date, 'Valore aggiornato a mano dall''estratto conto.');

  -- Ultimi tre mesi, dal più vecchio; si salta tutto ciò che cadrebbe nel futuro.
  for m in reverse 2..0 loop
    base := (date_trunc('month', current_date) - make_interval(months => m))::date;

    if base <= current_date then
      insert into public.transactions (space_id, account_id, category_id, direction, amount_cents, occurred_on, description)
      values (sa, a_cc, c_affitto, 'outflow', 75000, base, 'Affitto');
    end if;
    if base + 1 <= current_date then
      -- Versamento mensile al conto titoli e acquisto di quote: il resto rimane liquidità.
      perform public.create_transfer(a_cc, a_titoli, 20000, base + 1, 'Versamento mensile');
      perform public.create_transfer(a_cc, a_risp, 30000, base + 1, 'Accantonamento');
    end if;
    if base + 2 <= current_date then
      perform public.record_investment_trade(etf, a_titoli, 'buy', 18000, 1.5, base + 2, 'Acquisto mensile');
    end if;
    if base + 4 <= current_date then
      insert into public.transactions (space_id, account_id, category_id, direction, amount_cents, occurred_on, description)
      values (sa, a_cc, c_internet, 'outflow', 2999, base + 4, 'Fibra casa'),
             (sa, a_carta, c_abbon, 'outflow', 1299, base + 4, 'Streaming');
    end if;
    if base + 6 <= current_date then
      insert into public.transactions (space_id, account_id, category_id, direction, amount_cents, occurred_on, description)
      values (sa, a_carta, c_spesa, 'outflow', 8640 + m * 310, base + 6, 'Supermercato');
    end if;
    if base + 9 <= current_date then
      insert into public.transactions (space_id, account_id, category_id, direction, amount_cents, occurred_on, description)
      values (sa, a_cc, c_luce, 'outflow', 6520 - m * 450, base + 9, 'Bolletta luce'),
             (sa, a_cc, c_gas, 'outflow', 4810 + m * 900, base + 9, 'Bolletta gas'),
             (sa, a_carta, c_carb, 'outflow', 6000, base + 9, 'Rifornimento');
    end if;
    if base + 12 <= current_date then
      insert into public.transactions (space_id, account_id, category_id, direction, amount_cents, occurred_on, description)
      values (sa, a_cash, c_rist, 'outflow', 2850, base + 12, 'Pranzo fuori'),
             (sa, a_carta, c_spesa, 'outflow', 6230, base + 12, 'Supermercato');
    end if;
    if base + 17 <= current_date then
      insert into public.transactions (space_id, account_id, category_id, direction, amount_cents, occurred_on, description)
      values (sa, a_carta, c_asporto, 'outflow', 2400, base + 17, 'Pizza a domicilio'),
             (sa, a_carta, c_spesa, 'outflow', 4710, base + 17, 'Spesa settimanale');
    end if;
    if base + 21 <= current_date then
      insert into public.transactions (space_id, account_id, category_id, direction, amount_cents, occurred_on, description)
      values (sa, a_carta, c_spesa, 'outflow', 9120, base + 21, 'Supermercato'),
             (sa, a_carta, c_carb, 'outflow', 5500, base + 21, 'Rifornimento');
    end if;
    if base + 26 <= current_date then
      insert into public.transactions (space_id, account_id, category_id, direction, amount_cents, occurred_on, description)
      values (sa, a_cc, c_stip, 'inflow', 215000, base + 26, 'Stipendio');
    end if;
    if base + 27 <= current_date then
      -- Saldo mensile della carta di credito.
      perform public.create_transfer(a_cc, a_carta, 45000, base + 27, 'Addebito carta');
    end if;
  end loop;

  insert into public.transactions (space_id, account_id, category_id, direction, amount_cents, occurred_on, description)
  values (sa, a_cash, c_farmaci, 'outflow', 1850, current_date - 40, 'Farmacia'),
         (sa, a_carta, c_abbigl, 'outflow', 8990, current_date - 25, 'Scarpe'),
         (sa, a_risp, c_interessi, 'inflow', 1240, current_date - 30, 'Interessi trimestrali');

  -- Valutazione di mercato dell'ETF più recente del capitale versato.
  update public.investments
  set current_value_cents = invested_amount_cents + 2350, valuation_date = current_date
  where id = etf;

  insert into public.financial_debts (space_id, name, lender, type, currency, original_principal_cents,
    outstanding_balance_cents, annual_interest_rate, monthly_payment_cents, started_on, due_on)
  values (sa, 'Prestito auto', 'Banca di prova', 'loan', 'EUR', 1200000, 840000, 4.5, 25000,
    current_date - 730, current_date + 1095);

  -- Ricorrenze: una da confermare oggi, le altre in arrivo.
  next_salary := date_trunc('month', current_date)::date + 26;
  if next_salary < current_date then
    next_salary := (next_salary + interval '1 month')::date;
  end if;
  insert into public.recurring_items (space_id, account_id, category_id, direction, amount_cents, description,
    frequency, start_on, next_due_on)
  values
    (sa, a_cc, c_palestra, 'outflow', 4500, 'Abbonamento palestra', 'monthly',
      (current_date - interval '2 months')::date, current_date),
    (sa, a_cc, c_affitto, 'outflow', 75000, 'Affitto', 'monthly',
      (date_trunc('month', current_date) - interval '2 months')::date,
      (date_trunc('month', current_date) + interval '1 month')::date),
    (sa, a_cc, c_stip, 'inflow', 215000, 'Stipendio', 'monthly',
      (next_salary - interval '3 months')::date, next_salary),
    (sa, a_cc, c_bollo, 'outflow', 52000, 'Assicurazione auto', 'yearly',
      current_date + 20, current_date + 20);

  -- Scadenze: una in arrivo, una in ritardo, una già pagata.
  insert into public.deadlines (space_id, account_id, category_id, direction, amount_cents, title, due_on, notes)
  values
    (sa, a_cc, c_bollo, 'outflow', 21200, 'Bollo auto', current_date + 12, null),
    (sa, a_cc, c_rifiuti, 'outflow', 18900, 'TARI seconda rata', current_date - 5, 'Avviso del Comune');
  insert into public.deadlines (space_id, account_id, category_id, direction, amount_cents, title, due_on)
  values (sa, a_cc, c_assic_casa, 'outflow', 14500, 'Assicurazione casa', current_date - 20)
  returning id into dl;
  perform public.complete_deadline(dl);

  -- 4. Spazio condiviso "Casa": A owner, inviti a B (member) e C (viewer).
  sh := public.create_shared_space('Casa');
  perform public.invite_to_space(sh, 'utente.b@test.local', 'member');
  perform public.invite_to_space(sh, 'utente.c@test.local', 'viewer');

  select c.id into h_spesa from public.categories c join public.categories p on p.id = c.parent_id
    where c.space_id = sh and p.name = 'Alimentazione' and c.name = 'Spesa alimentare';
  select c.id into h_rist from public.categories c join public.categories p on p.id = c.parent_id
    where c.space_id = sh and p.name = 'Alimentazione' and c.name = 'Ristoranti e bar';
  select c.id into h_luce from public.categories c join public.categories p on p.id = c.parent_id
    where c.space_id = sh and p.name = 'Utenze' and c.name = 'Luce';
  select c.id into h_internet from public.categories c join public.categories p on p.id = c.parent_id
    where c.space_id = sh and p.name = 'Utenze' and c.name = 'Internet e telefono';
  select c.id into h_manut from public.categories c join public.categories p on p.id = c.parent_id
    where c.space_id = sh and p.name = 'Casa' and c.name = 'Manutenzione e riparazioni';
  if num_nulls(h_spesa, h_rist, h_luce, h_internet, h_manut) > 0 then
    raise exception 'Seed: categorie dello spazio condiviso non trovate';
  end if;

  -- I controlli differiti dei trasferimenti girano a fine transazione e usano
  -- l'identità corrente: li si esegue ora, finché l'utente è ancora A.
  set constraints all immediate;
  set constraints all deferred;

  -- 5. Utente B: accetta l'invito, ha un conto personale con qualche movimento.
  perform set_config('request.jwt.claims',
    json_build_object('sub', ub, 'role', 'authenticated', 'email', 'utente.b@test.local')::text, true);
  perform public.accept_invitation(
    (select id from public.space_invitations where space_id = sh and email = 'utente.b@test.local'));

  insert into public.accounts (space_id, name, type, currency, initial_balance_cents, opened_on)
  values (sb, 'Conto corrente B', 'checking', 'EUR', 120000, current_date - 120)
  returning id into b_cc;
  for m in reverse 2..0 loop
    base := (date_trunc('month', current_date) - make_interval(months => m))::date;
    if base + 7 <= current_date then
      insert into public.transactions (space_id, account_id, category_id, direction, amount_cents, occurred_on, description)
      values (sb, b_cc, b_spesa, 'outflow', 5340, base + 7, 'Spesa'),
             (sb, b_cc, b_mezzi, 'outflow', 3500, base + 7, 'Abbonamento bus');
    end if;
    if base + 19 <= current_date then
      insert into public.transactions (space_id, account_id, category_id, direction, amount_cents, occurred_on, description)
      values (sb, b_cc, b_rist, 'outflow', 3200, base + 19, 'Aperitivo');
    end if;
    if base + 26 <= current_date then
      insert into public.transactions (space_id, account_id, category_id, direction, amount_cents, occurred_on, description)
      values (sb, b_cc, b_stip, 'inflow', 185000, base + 26, 'Stipendio');
    end if;
  end loop;

  -- 6. Utente C: accetta l'invito come viewer, ha un conto personale.
  perform set_config('request.jwt.claims',
    json_build_object('sub', uc, 'role', 'authenticated', 'email', 'utente.c@test.local')::text, true);
  perform public.accept_invitation(
    (select id from public.space_invitations where space_id = sh and email = 'utente.c@test.local'));

  insert into public.accounts (space_id, name, type, currency, initial_balance_cents, opened_on)
  values (sc, 'Conto corrente C', 'checking', 'EUR', 50000, current_date - 60)
  returning id into c_cc;
  insert into public.transactions (space_id, account_id, category_id, direction, amount_cents, occurred_on, description)
  values (sc, c_cc, c2_stip, 'inflow', 140000, current_date - 32, 'Stipendio'),
         (sc, c_cc, c2_spesa, 'outflow', 4120, current_date - 10, 'Spesa');

  -- 7. Spese condivise tra A e B, e un rimborso di B ad A.
  perform set_config('request.jwt.claims',
    json_build_object('sub', ua, 'role', 'authenticated', 'email', 'utente.a@test.local')::text, true);
  perform public.save_shared_expense(null, sh, current_date - 45, 'Spesa grande', h_spesa, 12480, ua, 'equal',
    jsonb_build_array(jsonb_build_object('member_user_id', ua, 'amount_cents', 6240),
                      jsonb_build_object('member_user_id', ub, 'amount_cents', 6240)), null);
  perform public.save_shared_expense(null, sh, current_date - 30, 'Internet casa', h_internet, 2990, ua, 'amount',
    jsonb_build_array(jsonb_build_object('member_user_id', ua, 'amount_cents', 1495),
                      jsonb_build_object('member_user_id', ub, 'amount_cents', 1495)), null);
  perform public.save_shared_expense(null, sh, current_date - 8, 'Idraulico', h_manut, 9000, ua, 'equal',
    jsonb_build_array(jsonb_build_object('member_user_id', ua, 'amount_cents', 4500),
                      jsonb_build_object('member_user_id', ub, 'amount_cents', 4500)), null);

  perform set_config('request.jwt.claims',
    json_build_object('sub', ub, 'role', 'authenticated', 'email', 'utente.b@test.local')::text, true);
  perform public.save_shared_expense(null, sh, current_date - 38, 'Bolletta luce', h_luce, 8460, ub, 'equal',
    jsonb_build_array(jsonb_build_object('member_user_id', ua, 'amount_cents', 4230),
                      jsonb_build_object('member_user_id', ub, 'amount_cents', 4230)), null);
  perform public.save_shared_expense(null, sh, current_date - 15, 'Cena fuori', h_rist, 7000, ub, 'amount',
    jsonb_build_array(jsonb_build_object('member_user_id', ua, 'amount_cents', 4000),
                      jsonb_build_object('member_user_id', ub, 'amount_cents', 3000)), null);
  perform public.save_shared_settlement(null, sh, current_date - 20, ub, ua, 3000, 'rimborso',
    'Rimborso spesa grande', null);

  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
end
$seed$;
