-- 상단 메뉴 설정에 '마케팅 대행'(/marketing)을 더한다. 여러 번 실행해도 안전하다.
-- 0029 는 key 를 about·explore·faq 로만 받는다 — 검사 조건을 넓힌다.
alter table public.site_menus drop constraint if exists site_menus_key_check;
alter table public.site_menus
  add constraint site_menus_key_check check (key in ('about', 'explore', 'faq', 'marketing'));
