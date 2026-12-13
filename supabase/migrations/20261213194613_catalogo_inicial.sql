create table public.comunidades (id bigint generated always as identity primary key, nombre text not null unique, orden integer not null default 0);
create table public.provincias (id bigint generated always as identity primary key, comunidad_id bigint not null references public.comunidades(id), nombre text not null, unique(comunidad_id, nombre));
create index provincias_comunidad_id_idx on public.provincias(comunidad_id);
create table public.artistas (id text primary key, nombre text not null, ciudad text not null, genero text not null, imagen_path text, posicion_imagen jsonb, destacado_inicio boolean not null default false, orden integer not null default 0);


alter table public.artistas enable row level security;
revoke all on public.artistas from anon, authenticated;
grant select on public.artistas to anon, authenticated;
create policy lectura_catalogo on public.artistas for select to anon, authenticated using (true);

alter table public.comunidades enable row level security;
revoke all on public.comunidades from anon, authenticated;
grant select on public.comunidades to anon, authenticated;
create policy lectura_catalogo on public.comunidades for select to anon, authenticated using (true);

alter table public.provincias enable row level security;
revoke all on public.provincias from anon, authenticated;
grant select on public.provincias to anon, authenticated;
create policy lectura_catalogo on public.provincias for select to anon, authenticated using (true);

insert into public.comunidades(nombre, orden) values ('Andalucía', 0);

insert into public.provincias(comunidad_id, nombre) select c.id, p.nombre from public.comunidades c cross join (values ('Almería'),('Cádiz'),('Córdoba'),('Granada'),('Huelva'),('Jaén'),('Málaga'),('Sevilla')) p(nombre) where c.nombre = 'Andalucía';

insert into public.comunidades(nombre, orden) values ('Aragón', 1);

insert into public.provincias(comunidad_id, nombre) select c.id, p.nombre from public.comunidades c cross join (values ('Huesca'),('Teruel'),('Zaragoza')) p(nombre) where c.nombre = 'Aragón';

insert into public.comunidades(nombre, orden) values ('Asturias', 2);

insert into public.provincias(comunidad_id, nombre) select c.id, p.nombre from public.comunidades c cross join (values ('Asturias')) p(nombre) where c.nombre = 'Asturias';

insert into public.comunidades(nombre, orden) values ('Illes Balears', 3);

insert into public.provincias(comunidad_id, nombre) select c.id, p.nombre from public.comunidades c cross join (values ('Illes Balears')) p(nombre) where c.nombre = 'Illes Balears';

insert into public.comunidades(nombre, orden) values ('Canarias', 4);

insert into public.provincias(comunidad_id, nombre) select c.id, p.nombre from public.comunidades c cross join (values ('Las Palmas'),('Santa Cruz de Tenerife')) p(nombre) where c.nombre = 'Canarias';

insert into public.comunidades(nombre, orden) values ('Cantabria', 5);

insert into public.provincias(comunidad_id, nombre) select c.id, p.nombre from public.comunidades c cross join (values ('Cantabria')) p(nombre) where c.nombre = 'Cantabria';

insert into public.comunidades(nombre, orden) values ('Castilla y León', 6);

insert into public.provincias(comunidad_id, nombre) select c.id, p.nombre from public.comunidades c cross join (values ('Ávila'),('Burgos'),('León'),('Palencia'),('Salamanca'),('Segovia'),('Soria'),('Valladolid'),('Zamora')) p(nombre) where c.nombre = 'Castilla y León';

insert into public.comunidades(nombre, orden) values ('Castilla-La Mancha', 7);

insert into public.provincias(comunidad_id, nombre) select c.id, p.nombre from public.comunidades c cross join (values ('Albacete'),('Ciudad Real'),('Cuenca'),('Guadalajara'),('Toledo')) p(nombre) where c.nombre = 'Castilla-La Mancha';

insert into public.comunidades(nombre, orden) values ('Cataluña', 8);

insert into public.provincias(comunidad_id, nombre) select c.id, p.nombre from public.comunidades c cross join (values ('Barcelona'),('Girona'),('Lleida'),('Tarragona')) p(nombre) where c.nombre = 'Cataluña';

insert into public.comunidades(nombre, orden) values ('Comunitat Valenciana', 9);

insert into public.provincias(comunidad_id, nombre) select c.id, p.nombre from public.comunidades c cross join (values ('Alicante'),('Castellón'),('Valencia')) p(nombre) where c.nombre = 'Comunitat Valenciana';

insert into public.comunidades(nombre, orden) values ('Extremadura', 10);

insert into public.provincias(comunidad_id, nombre) select c.id, p.nombre from public.comunidades c cross join (values ('Badajoz'),('Cáceres')) p(nombre) where c.nombre = 'Extremadura';

insert into public.comunidades(nombre, orden) values ('Galicia', 11);

insert into public.provincias(comunidad_id, nombre) select c.id, p.nombre from public.comunidades c cross join (values ('A Coruña'),('Lugo'),('Ourense'),('Pontevedra')) p(nombre) where c.nombre = 'Galicia';

insert into public.comunidades(nombre, orden) values ('Comunidad de Madrid', 12);

insert into public.provincias(comunidad_id, nombre) select c.id, p.nombre from public.comunidades c cross join (values ('Madrid')) p(nombre) where c.nombre = 'Comunidad de Madrid';

insert into public.comunidades(nombre, orden) values ('Región de Murcia', 13);

insert into public.provincias(comunidad_id, nombre) select c.id, p.nombre from public.comunidades c cross join (values ('Murcia')) p(nombre) where c.nombre = 'Región de Murcia';

insert into public.comunidades(nombre, orden) values ('Navarra', 14);

insert into public.provincias(comunidad_id, nombre) select c.id, p.nombre from public.comunidades c cross join (values ('Navarra')) p(nombre) where c.nombre = 'Navarra';

insert into public.comunidades(nombre, orden) values ('País Vasco', 15);

insert into public.provincias(comunidad_id, nombre) select c.id, p.nombre from public.comunidades c cross join (values ('Araba/Álava'),('Bizkaia'),('Gipuzkoa')) p(nombre) where c.nombre = 'País Vasco';

insert into public.comunidades(nombre, orden) values ('La Rioja', 16);

insert into public.provincias(comunidad_id, nombre) select c.id, p.nombre from public.comunidades c cross join (values ('La Rioja')) p(nombre) where c.nombre = 'La Rioja';

insert into public.comunidades(nombre, orden) values ('Ceuta', 17);

insert into public.provincias(comunidad_id, nombre) select c.id, p.nombre from public.comunidades c cross join (values ('Ceuta')) p(nombre) where c.nombre = 'Ceuta';

insert into public.comunidades(nombre, orden) values ('Melilla', 18);

insert into public.provincias(comunidad_id, nombre) select c.id, p.nombre from public.comunidades c cross join (values ('Melilla')) p(nombre) where c.nombre = 'Melilla';

insert into public.artistas(id,nombre,ciudad,genero,imagen_path,posicion_imagen,destacado_inicio,orden) values ('flako-nko','Flako NKO','Cuatro Caminos','Trap','flako-nko.jpg',null,true,0);

insert into public.artistas(id,nombre,ciudad,genero,imagen_path,posicion_imagen,destacado_inicio,orden) values ('sharapova','Sharapova','Murcia','Reggaetón','sharapova.jpg',null,true,1);

insert into public.artistas(id,nombre,ciudad,genero,imagen_path,posicion_imagen,destacado_inicio,orden) values ('verdu-sz','Verdu SZ','Madrid','Rap','verdu-sz.jpg',null,true,2);

insert into public.artistas(id,nombre,ciudad,genero,imagen_path,posicion_imagen,destacado_inicio,orden) values ('navio-kns','Navio KNS','Collado Villalba','Rap','navio-kns.jpg',null,false,3);

insert into public.artistas(id,nombre,ciudad,genero,imagen_path,posicion_imagen,destacado_inicio,orden) values ('vampi','Vampi','Madrid','Trap','vampi.jpg',null,false,4);

insert into public.artistas(id,nombre,ciudad,genero,imagen_path,posicion_imagen,destacado_inicio,orden) values ('retro-1312','Retro 1312','Murcia','Trap','retro-1312.jpg',null,false,5);

insert into public.artistas(id,nombre,ciudad,genero,imagen_path,posicion_imagen,destacado_inicio,orden) values ('biberon','Biberon','Cuatro Caminos','Trap','biberon.webp',null,false,6);

insert into public.artistas(id,nombre,ciudad,genero,imagen_path,posicion_imagen,destacado_inicio,orden) values ('adan','Adan','Barcelona','Reggaetón','adan.jpg','{"top":"20%","left":"50%"}'::jsonb,false,7);

insert into storage.buckets(id, name, public, file_size_limit, allowed_mime_types) values ('artistas', 'artistas', true, 5242880, array['image/jpeg','image/webp','image/png']);
