-- Para una instalación existente: ejecutar una sola vez antes de publicar la versión 5.
-- No cambia el álbum, las claves, las invitaciones ni las partidas antiguas.
begin;
alter table public.exp028_progress drop constraint if exists exp028_progress_step_check;
alter table public.exp028_progress add constraint exp028_progress_step_check check (step between 0 and 29);
commit;
