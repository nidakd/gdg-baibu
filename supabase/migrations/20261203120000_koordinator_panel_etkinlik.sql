-- Koordinatör kaydı panelden eklenen etkinliklerde reddediliyordu: event_id kısıtı sadece
-- GDG Community'nin sayısal id'lerini kabul ediyordu, panel etkinliklerinin (site_events) id'si
-- ise UUID. Kısıt artık ikisini de kabul ediyor.

alter table public.event_coordinators drop constraint event_coordinators_event_id_check;
alter table public.event_coordinators add constraint event_coordinators_event_id_check check (
  event_id ~ '^[0-9]{1,12}$'
  or event_id ~ '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
);
