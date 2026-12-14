create table public.portfolio_admins(user_id uuid primary key references auth.users(id) on delete cascade);
alter table public.portfolio_admins enable row level security;
revoke all on public.portfolio_admins from public, anon, authenticated, service_role;
grant select on public.portfolio_admins to authenticated;
create policy admin_self_read on public.portfolio_admins for select to authenticated using (user_id=(select auth.uid()));
grant select on public.portfolio_events to authenticated;
create policy admin_events_read on public.portfolio_events for select to authenticated using (exists(select 1 from public.portfolio_admins a where a.user_id=(select auth.uid())));
create table public.portfolio_contacts(
 id bigint generated always as identity primary key,
 created_at timestamptz not null default now(),
 name text not null check(char_length(name) between 2 and 100),
 email text not null check(char_length(email) between 3 and 254 and position('@' in email)>1),
 company text not null default '' check(char_length(company)<=120),
 message text not null check(char_length(message) between 10 and 2000)
);
alter table public.portfolio_contacts enable row level security;
revoke all on public.portfolio_contacts from public, anon, authenticated, service_role;
revoke all on sequence public.portfolio_contacts_id_seq from public, anon, authenticated, service_role;
grant select on public.portfolio_contacts to authenticated, service_role;
grant insert on public.portfolio_contacts to service_role;
grant usage,select on sequence public.portfolio_contacts_id_seq to service_role;
create policy admin_contacts_read on public.portfolio_contacts for select to authenticated using (exists(select 1 from public.portfolio_admins a where a.user_id=(select auth.uid())));
create index portfolio_contacts_created_idx on public.portfolio_contacts(created_at desc);
create function public.portfolio_stats(p_days integer default 30)
returns table(day text,event text,total bigint)
language plpgsql security invoker set search_path='' as $$
begin
 if not exists(select 1 from public.portfolio_admins a where a.user_id=(select auth.uid())) then raise insufficient_privilege; end if;
 if p_days is null or p_days not in (7,30,90) then raise invalid_parameter_value; end if;
 return query select to_char(e.created_at at time zone 'UTC','YYYY-MM-DD'),e.event,count(*)
 from public.portfolio_events e
 where e.created_at >= ((now() at time zone 'UTC')::date - (p_days-1))::timestamp at time zone 'UTC'
 and e.created_at < (((now() at time zone 'UTC')::date + 1)::timestamp at time zone 'UTC')
 group by 1,2 order by 1,2;
end $$;
revoke all on function public.portfolio_stats(integer) from public,anon,authenticated,service_role;
grant execute on function public.portfolio_stats(integer) to authenticated;
create function public.portfolio_record_event(p_event text) returns boolean
language plpgsql security invoker set search_path='' as $$
begin
 if p_event is null or p_event not in ('page_view','cv_view','cv_download','linkedin_click','contact_click') then raise invalid_parameter_value; end if;
 perform pg_advisory_xact_lock(412991,1);
 if (select count(*) from public.portfolio_events where created_at>now()-interval '1 minute')>=60 then return false; end if;
 insert into public.portfolio_events(event) values (p_event);
 return true;
end $$;
revoke all on function public.portfolio_record_event(text) from public,anon,authenticated,service_role;
grant execute on function public.portfolio_record_event(text) to service_role;
create function public.portfolio_record_contact(p_name text,p_email text,p_company text,p_message text) returns boolean
language plpgsql security invoker set search_path='' as $$
begin
 perform pg_advisory_xact_lock(412991,2);
 if (select count(*) from public.portfolio_contacts where created_at>now()-interval '1 minute')>=5 then return false; end if;
 insert into public.portfolio_contacts(name,email,company,message) values (p_name,p_email,coalesce(p_company,''),p_message);
 return true;
end $$;
revoke all on function public.portfolio_record_contact(text,text,text,text) from public,anon,authenticated,service_role;
grant execute on function public.portfolio_record_contact(text,text,text,text) to service_role;