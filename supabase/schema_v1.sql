--
-- PostgreSQL database dump
--

\restrict a5NE5jKfhXwsqs8bMLclrYAYJD8DHmwGmNqyddBBjynbqEK28QM236aLtie1ZQF

-- Dumped from database version 17.11
-- Dumped by pg_dump version 19.0 (Postgres.app)

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Name: public; Type: SCHEMA; Schema: -; Owner: -
--

CREATE SCHEMA public;


--
-- Name: SCHEMA public; Type: COMMENT; Schema: -; Owner: -
--

COMMENT ON SCHEMA public IS 'standard public schema';


--
-- Name: auth_is_gestor(); Type: FUNCTION; Schema: public; Owner: -
--

CREATE FUNCTION public.auth_is_gestor() RETURNS boolean
    LANGUAGE sql STABLE SECURITY DEFINER
    SET search_path TO 'public'
    AS $$
  select coalesce((select role = 'gestor' from profiles where id = auth.uid()), false)
$$;


--
-- Name: auth_org_id(); Type: FUNCTION; Schema: public; Owner: -
--

CREATE FUNCTION public.auth_org_id() RETURNS uuid
    LANGUAGE sql STABLE SECURITY DEFINER
    SET search_path TO 'public'
    AS $$
  select organization_id from profiles where id = auth.uid()
$$;


--
-- Name: handle_new_user(); Type: FUNCTION; Schema: public; Owner: -
--

CREATE FUNCTION public.handle_new_user() RETURNS trigger
    LANGUAGE plpgsql SECURITY DEFINER
    SET search_path TO 'public'
    AS $$
declare
  new_org_id uuid;
begin
  insert into organizations (name)
  values (coalesce(new.raw_user_meta_data->>'org_name', 'Minha Empresa'))
  returning id into new_org_id;

  insert into profiles (id, organization_id, full_name, role)
  values (
    new.id,
    new_org_id,
    coalesce(new.raw_user_meta_data->>'full_name', ''),
    'gestor'
  );

  return new;
end;
$$;


--
-- Name: user_org_id(); Type: FUNCTION; Schema: public; Owner: -
--

CREATE FUNCTION public.user_org_id() RETURNS uuid
    LANGUAGE sql STABLE SECURITY DEFINER
    SET search_path TO 'public'
    AS $$
  select organization_id from public.profiles where id = auth.uid()
$$;


SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: ai_outputs; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.ai_outputs (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    opportunity_id uuid NOT NULL,
    output_type text NOT NULL,
    content jsonb NOT NULL,
    created_at timestamp with time zone DEFAULT now(),
    event_id uuid,
    CONSTRAINT ai_outputs_output_type_check CHECK ((output_type = ANY (ARRAY['analise_qualitativa'::text, 'roteiro'::text, 'dryrun'::text, 'mocking'::text, 'abordagem'::text])))
);


--
-- Name: documents; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.documents (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    opportunity_id uuid NOT NULL,
    persona_id uuid,
    file_name text NOT NULL,
    file_path text NOT NULL,
    file_size integer,
    mime_type text,
    extracted_text text,
    created_at timestamp with time zone DEFAULT now()
);


--
-- Name: event_personas; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.event_personas (
    event_id uuid NOT NULL,
    persona_id uuid NOT NULL
);


--
-- Name: events; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.events (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    opportunity_id uuid NOT NULL,
    type text NOT NULL,
    title text NOT NULL,
    occurred_at timestamp with time zone DEFAULT now() NOT NULL,
    description text,
    objective text,
    feedback text,
    created_at timestamp with time zone DEFAULT now(),
    updated_at timestamp with time zone DEFAULT now()
);


--
-- Name: COLUMN events.type; Type: COMMENT; Schema: public; Owner: -
--

COMMENT ON COLUMN public.events.type IS 'reuniao, email, ligacao, mensagem, almoco, noticia, conversa_mercado, outro. Lista mantida no app.';


--
-- Name: COLUMN events.occurred_at; Type: COMMENT; Schema: public; Owner: -
--

COMMENT ON COLUMN public.events.occurred_at IS 'Quando o evento aconteceu, não quando foi registrado.';


--
-- Name: COLUMN events.feedback; Type: COMMENT; Schema: public; Owner: -
--

COMMENT ON COLUMN public.events.feedback IS 'O olhar do vendedor depois da reunião. Desdobramentos posteriores viram novos eventos.';


--
-- Name: opportunities; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.opportunities (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    organization_id uuid NOT NULL,
    owner_id uuid NOT NULL,
    company_name text NOT NULL,
    estimated_value numeric,
    stage text DEFAULT 'prospeccao'::text NOT NULL,
    outcome text,
    expected_close_date date,
    context text,
    company_experience text,
    products_services text,
    industry_strategy text,
    created_at timestamp with time zone DEFAULT now(),
    updated_at timestamp with time zone DEFAULT now(),
    budget_context text,
    commercial_constraints text,
    payment_assumptions text,
    CONSTRAINT opportunities_outcome_check CHECK ((outcome = ANY (ARRAY['won'::text, 'lost'::text]))),
    CONSTRAINT opportunities_stage_check CHECK ((stage = ANY (ARRAY['prospeccao'::text, 'qualificacao'::text, 'proposta'::text, 'negociacao'::text, 'fechamento'::text])))
);


--
-- Name: COLUMN opportunities.budget_context; Type: COMMENT; Schema: public; Owner: -
--

COMMENT ON COLUMN public.opportunities.budget_context IS 'Lado do cliente: orçamento disponível, ciclo orçamentário, alçadas de aprovação.';


--
-- Name: COLUMN opportunities.commercial_constraints; Type: COMMENT; Schema: public; Owner: -
--

COMMENT ON COLUMN public.opportunities.commercial_constraints IS 'Lado do vendedor: margem, alçada de desconto, o que pode e o que não pode oferecer.';


--
-- Name: COLUMN opportunities.payment_assumptions; Type: COMMENT; Schema: public; Owner: -
--

COMMENT ON COLUMN public.opportunities.payment_assumptions IS 'Condições de pagamento discutidas ou pretendidas.';


--
-- Name: organizations; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.organizations (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    name text NOT NULL,
    created_at timestamp with time zone DEFAULT now(),
    product_context text
);


--
-- Name: COLUMN organizations.product_context; Type: COMMENT; Schema: public; Owner: -
--

COMMENT ON COLUMN public.organizations.product_context IS 'Descrição livre do que a empresa vende. Alimenta todos os geradores de IA.';


--
-- Name: personas; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.personas (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    opportunity_id uuid NOT NULL,
    full_name text NOT NULL,
    job_title text,
    email text,
    linkedin_url text,
    influence_profile text DEFAULT 'neutro'::text NOT NULL,
    personal_experience text,
    created_at timestamp with time zone DEFAULT now(),
    updated_at timestamp with time zone DEFAULT now(),
    CONSTRAINT personas_influence_profile_check CHECK ((influence_profile = ANY (ARRAY['promotor'::text, 'neutro'::text, 'detrator'::text])))
);


--
-- Name: profiles; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.profiles (
    id uuid NOT NULL,
    organization_id uuid,
    full_name text,
    role text DEFAULT 'vendedor'::text NOT NULL,
    products_services text,
    language text DEFAULT 'pt'::text,
    created_at timestamp with time zone DEFAULT now(),
    CONSTRAINT profiles_language_check CHECK ((language = ANY (ARRAY['pt'::text, 'en'::text]))),
    CONSTRAINT profiles_role_check CHECK ((role = ANY (ARRAY['vendedor'::text, 'gestor'::text])))
);


--
-- Name: ai_outputs ai_outputs_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.ai_outputs
    ADD CONSTRAINT ai_outputs_pkey PRIMARY KEY (id);


--
-- Name: documents documents_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.documents
    ADD CONSTRAINT documents_pkey PRIMARY KEY (id);


--
-- Name: event_personas event_personas_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.event_personas
    ADD CONSTRAINT event_personas_pkey PRIMARY KEY (event_id, persona_id);


--
-- Name: events events_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.events
    ADD CONSTRAINT events_pkey PRIMARY KEY (id);


--
-- Name: opportunities opportunities_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.opportunities
    ADD CONSTRAINT opportunities_pkey PRIMARY KEY (id);


--
-- Name: organizations organizations_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.organizations
    ADD CONSTRAINT organizations_pkey PRIMARY KEY (id);


--
-- Name: personas personas_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.personas
    ADD CONSTRAINT personas_pkey PRIMARY KEY (id);


--
-- Name: profiles profiles_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.profiles
    ADD CONSTRAINT profiles_pkey PRIMARY KEY (id);


--
-- Name: ai_outputs_event_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX ai_outputs_event_idx ON public.ai_outputs USING btree (event_id, output_type, created_at DESC);


--
-- Name: event_personas_persona_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX event_personas_persona_idx ON public.event_personas USING btree (persona_id);


--
-- Name: events_opportunity_occurred_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX events_opportunity_occurred_idx ON public.events USING btree (opportunity_id, occurred_at DESC);


--
-- Name: idx_ai_outputs_opportunity; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_ai_outputs_opportunity ON public.ai_outputs USING btree (opportunity_id);


--
-- Name: idx_documents_opportunity; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_documents_opportunity ON public.documents USING btree (opportunity_id);


--
-- Name: idx_opportunities_org; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_opportunities_org ON public.opportunities USING btree (organization_id);


--
-- Name: idx_opportunities_owner; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_opportunities_owner ON public.opportunities USING btree (owner_id);


--
-- Name: idx_personas_opportunity; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_personas_opportunity ON public.personas USING btree (opportunity_id);


--
-- Name: ai_outputs ai_outputs_event_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.ai_outputs
    ADD CONSTRAINT ai_outputs_event_id_fkey FOREIGN KEY (event_id) REFERENCES public.events(id) ON DELETE SET NULL;


--
-- Name: ai_outputs ai_outputs_opportunity_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.ai_outputs
    ADD CONSTRAINT ai_outputs_opportunity_id_fkey FOREIGN KEY (opportunity_id) REFERENCES public.opportunities(id) ON DELETE CASCADE;


--
-- Name: documents documents_opportunity_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.documents
    ADD CONSTRAINT documents_opportunity_id_fkey FOREIGN KEY (opportunity_id) REFERENCES public.opportunities(id) ON DELETE CASCADE;


--
-- Name: documents documents_persona_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.documents
    ADD CONSTRAINT documents_persona_id_fkey FOREIGN KEY (persona_id) REFERENCES public.personas(id) ON DELETE SET NULL;


--
-- Name: event_personas event_personas_event_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.event_personas
    ADD CONSTRAINT event_personas_event_id_fkey FOREIGN KEY (event_id) REFERENCES public.events(id) ON DELETE CASCADE;


--
-- Name: event_personas event_personas_persona_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.event_personas
    ADD CONSTRAINT event_personas_persona_id_fkey FOREIGN KEY (persona_id) REFERENCES public.personas(id) ON DELETE CASCADE;


--
-- Name: events events_opportunity_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.events
    ADD CONSTRAINT events_opportunity_id_fkey FOREIGN KEY (opportunity_id) REFERENCES public.opportunities(id) ON DELETE CASCADE;


--
-- Name: opportunities opportunities_organization_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.opportunities
    ADD CONSTRAINT opportunities_organization_id_fkey FOREIGN KEY (organization_id) REFERENCES public.organizations(id) ON DELETE CASCADE;


--
-- Name: opportunities opportunities_owner_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.opportunities
    ADD CONSTRAINT opportunities_owner_id_fkey FOREIGN KEY (owner_id) REFERENCES public.profiles(id) ON DELETE CASCADE;


--
-- Name: personas personas_opportunity_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.personas
    ADD CONSTRAINT personas_opportunity_id_fkey FOREIGN KEY (opportunity_id) REFERENCES public.opportunities(id) ON DELETE CASCADE;


--
-- Name: profiles profiles_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.profiles
    ADD CONSTRAINT profiles_id_fkey FOREIGN KEY (id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: profiles profiles_organization_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.profiles
    ADD CONSTRAINT profiles_organization_id_fkey FOREIGN KEY (organization_id) REFERENCES public.organizations(id) ON DELETE CASCADE;


--
-- Name: ai_outputs; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.ai_outputs ENABLE ROW LEVEL SECURITY;

--
-- Name: opportunities apagar próprias oportunidades; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "apagar próprias oportunidades" ON public.opportunities FOR DELETE USING ((owner_id = auth.uid()));


--
-- Name: organizations atualizar própria organização; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "atualizar própria organização" ON public.organizations FOR UPDATE USING ((id = public.auth_org_id())) WITH CHECK ((id = public.auth_org_id()));


--
-- Name: opportunities criar oportunidades; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "criar oportunidades" ON public.opportunities FOR INSERT WITH CHECK (((organization_id = public.auth_org_id()) AND (owner_id = auth.uid())));


--
-- Name: organizations criar organização no cadastro; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "criar organização no cadastro" ON public.organizations FOR INSERT TO authenticated WITH CHECK (true);


--
-- Name: profiles criar próprio perfil; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "criar próprio perfil" ON public.profiles FOR INSERT WITH CHECK ((id = auth.uid()));


--
-- Name: documents; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.documents ENABLE ROW LEVEL SECURITY;

--
-- Name: opportunities editar próprias oportunidades; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "editar próprias oportunidades" ON public.opportunities FOR UPDATE USING ((owner_id = auth.uid()));


--
-- Name: profiles editar próprio perfil; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "editar próprio perfil" ON public.profiles FOR UPDATE USING ((id = auth.uid()));


--
-- Name: event_personas; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.event_personas ENABLE ROW LEVEL SECURITY;

--
-- Name: events; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.events ENABLE ROW LEVEL SECURITY;

--
-- Name: documents gerenciar documentos; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "gerenciar documentos" ON public.documents USING ((EXISTS ( SELECT 1
   FROM public.opportunities o
  WHERE ((o.id = documents.opportunity_id) AND (o.owner_id = auth.uid())))));


--
-- Name: events gerenciar eventos; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "gerenciar eventos" ON public.events USING ((EXISTS ( SELECT 1
   FROM public.opportunities o
  WHERE ((o.id = events.opportunity_id) AND (o.owner_id = auth.uid())))));


--
-- Name: ai_outputs gerenciar outputs de IA; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "gerenciar outputs de IA" ON public.ai_outputs USING ((EXISTS ( SELECT 1
   FROM public.opportunities o
  WHERE ((o.id = ai_outputs.opportunity_id) AND (o.owner_id = auth.uid())))));


--
-- Name: event_personas gerenciar participantes; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "gerenciar participantes" ON public.event_personas USING ((EXISTS ( SELECT 1
   FROM (public.events e
     JOIN public.opportunities o ON ((o.id = e.opportunity_id)))
  WHERE ((e.id = event_personas.event_id) AND (o.owner_id = auth.uid())))));


--
-- Name: personas gerenciar personas; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "gerenciar personas" ON public.personas USING ((EXISTS ( SELECT 1
   FROM public.opportunities o
  WHERE ((o.id = personas.opportunity_id) AND (o.owner_id = auth.uid())))));


--
-- Name: opportunities; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.opportunities ENABLE ROW LEVEL SECURITY;

--
-- Name: organizations; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.organizations ENABLE ROW LEVEL SECURITY;

--
-- Name: personas; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.personas ENABLE ROW LEVEL SECURITY;

--
-- Name: profiles; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

--
-- Name: documents ver documentos; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "ver documentos" ON public.documents FOR SELECT USING ((EXISTS ( SELECT 1
   FROM public.opportunities o
  WHERE ((o.id = documents.opportunity_id) AND (o.organization_id = public.auth_org_id()) AND ((o.owner_id = auth.uid()) OR public.auth_is_gestor())))));


--
-- Name: events ver eventos; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "ver eventos" ON public.events FOR SELECT USING ((EXISTS ( SELECT 1
   FROM public.opportunities o
  WHERE ((o.id = events.opportunity_id) AND (o.organization_id = public.auth_org_id()) AND ((o.owner_id = auth.uid()) OR public.auth_is_gestor())))));


--
-- Name: opportunities ver oportunidades; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "ver oportunidades" ON public.opportunities FOR SELECT USING (((organization_id = public.auth_org_id()) AND ((owner_id = auth.uid()) OR public.auth_is_gestor())));


--
-- Name: ai_outputs ver outputs de IA; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "ver outputs de IA" ON public.ai_outputs FOR SELECT USING ((EXISTS ( SELECT 1
   FROM public.opportunities o
  WHERE ((o.id = ai_outputs.opportunity_id) AND (o.organization_id = public.auth_org_id()) AND ((o.owner_id = auth.uid()) OR public.auth_is_gestor())))));


--
-- Name: event_personas ver participantes; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "ver participantes" ON public.event_personas FOR SELECT USING ((EXISTS ( SELECT 1
   FROM (public.events e
     JOIN public.opportunities o ON ((o.id = e.opportunity_id)))
  WHERE ((e.id = event_personas.event_id) AND (o.organization_id = public.auth_org_id()) AND ((o.owner_id = auth.uid()) OR public.auth_is_gestor())))));


--
-- Name: profiles ver perfis da própria organização; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "ver perfis da própria organização" ON public.profiles FOR SELECT USING ((organization_id = public.auth_org_id()));


--
-- Name: personas ver personas; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "ver personas" ON public.personas FOR SELECT USING ((EXISTS ( SELECT 1
   FROM public.opportunities o
  WHERE ((o.id = personas.opportunity_id) AND (o.organization_id = public.auth_org_id()) AND ((o.owner_id = auth.uid()) OR public.auth_is_gestor())))));


--
-- Name: organizations ver própria organização; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "ver própria organização" ON public.organizations FOR SELECT USING ((id = public.auth_org_id()));


--
-- PostgreSQL database dump complete
--

\unrestrict a5NE5jKfhXwsqs8bMLclrYAYJD8DHmwGmNqyddBBjynbqEK28QM236aLtie1ZQF


-- ============================================================
-- Gatilhos criados pelo projeto na tabela auth.users
-- ============================================================
CREATE TRIGGER on_auth_user_created AFTER INSERT ON auth.users FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- ============================================================
-- Regras de acesso do armazenamento de arquivos (storage)
-- ============================================================
CREATE POLICY documents_select ON storage.objects AS PERMISSIVE FOR SELECT TO authenticated USING (((bucket_id = 'documents'::text) AND ((storage.foldername(name))[1] = (user_org_id())::text)));
CREATE POLICY documents_insert ON storage.objects AS PERMISSIVE FOR INSERT TO authenticated WITH CHECK (((bucket_id = 'documents'::text) AND ((storage.foldername(name))[1] = (user_org_id())::text)));
CREATE POLICY documents_update ON storage.objects AS PERMISSIVE FOR UPDATE TO authenticated USING (((bucket_id = 'documents'::text) AND ((storage.foldername(name))[1] = (user_org_id())::text)));
CREATE POLICY documents_delete ON storage.objects AS PERMISSIVE FOR DELETE TO authenticated USING (((bucket_id = 'documents'::text) AND ((storage.foldername(name))[1] = (user_org_id())::text)));
