-- Versión 5.1: aplica después de 02-migracion-28.sql, solo en instalaciones existentes.
-- Conserva datos y progreso; se reutiliza el campo discoveries.
begin;
create or replace function public.exp028_execute(p_op text, p_args jsonb default '[]'::jsonb)
returns jsonb language plpgsql security invoker set search_path = '' as $$
declare result jsonb := '[]'::jsonb; affected bigint := 0;
begin
  case p_op
    when 'config_get' then
      select coalesce(jsonb_agg(to_jsonb(t)), '[]'::jsonb) into result
        from (select value from public.exp028_config where id=p_args->>0) t;
    when 'progress_get' then
      select coalesce(jsonb_agg(to_jsonb(t)), '[]'::jsonb) into result
        from (select * from public.exp028_progress where id=p_args->>0) t;
    when 'progress_insert' then
      insert into public.exp028_progress(id,updated,hints) values(p_args->>0,(p_args->>1)::bigint,p_args->>2) on conflict(id) do nothing;
      get diagnostics affected = row_count;
    when 'attempt_get' then
      select coalesce(jsonb_agg(to_jsonb(t)), '[]'::jsonb) into result
        from (select count,until from public.exp028_attempts where id=p_args->>0) t;
    when 'attempt_set' then
      insert into public.exp028_attempts(id,count,until) values(p_args->>0,(p_args->>1)::int,(p_args->>2)::bigint)
      on conflict(id) do update set count=excluded.count,until=excluded.until;
      get diagnostics affected = row_count;
    when 'attempt_delete' then
      delete from public.exp028_attempts where id=p_args->>0;
      get diagnostics affected = row_count;
    when 'players' then
      select coalesce(jsonb_agg(to_jsonb(t)), '[]'::jsonb) into result
        from (select id,step,started,updated from public.exp028_progress order by updated desc) t;
    when 'progress_count' then
      select jsonb_build_array(jsonb_build_object('n',count(*))) into result from public.exp028_progress where step>0;
    when 'config_set' then
      insert into public.exp028_config(id,value) values(p_args->>0,p_args->>1) on conflict(id) do update set value=excluded.value;
      get diagnostics affected = row_count;
    when 'progress_delete' then
      delete from public.exp028_progress where id=p_args->>0;
      get diagnostics affected = row_count;
    when 'progress_start' then
      update public.exp028_progress set started=1,updated=(p_args->>0)::bigint where id=p_args->>1;
      get diagnostics affected = row_count;
    when 'discoveries_set' then
      update public.exp028_progress set discoveries=p_args->>0,updated=(p_args->>1)::bigint where id=p_args->>2;
      get diagnostics affected = row_count;
    when 'hints_set' then
      update public.exp028_progress set hints=p_args->>0,updated=(p_args->>1)::bigint where id=p_args->>2;
      get diagnostics affected = row_count;
    when 'progress_resolve' then
      update public.exp028_progress set discoveries=p_args->>0,step=step+1,updated=(p_args->>1)::bigint
        where id=p_args->>2 and step=(p_args->>3)::int and started=1 and step<28;
      get diagnostics affected = row_count;
    when 'progress_advance' then
      update public.exp028_progress set step=step+1,updated=(p_args->>0)::bigint
        where id=p_args->>1 and step=(p_args->>2)::int and started=1;
      get diagnostics affected = row_count;
    else
      raise exception 'Operación desconocida';
  end case;
  return jsonb_build_object('rows',result,'changes',affected);
end;
$$;
revoke all on function public.exp028_execute(text,jsonb) from public, anon, authenticated;
grant execute on function public.exp028_execute(text,jsonb) to service_role;

commit;
