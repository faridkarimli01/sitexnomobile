# AI Edu Lab — mobile app (Expo / React Native)

Bu, `faridkarimli01/19july2026` reposundakı "AI Edu Lab" veb saytının (Claude Artifact olaraq
hazırlanmış tək-səhifəli sayt) **native React Native/Expo tətbiqinə** köçürülmüş versiyasıdır.
Dizayn, məlumat modeli, kurs/dərs məzmunu və Supabase backend eyni saxlanılıb — yalnız
render qatı HTML/CSS-dən React Native komponentlərinə çevrilib.

## Quraşdırma

```bash
npm install
npx expo start
```

Sonra terminalda çıxan QR kodu telefonunuzda **Expo Go** tətbiqi ilə skan edin, və ya
`i` / `a` düymələri ilə simulyatorda açın.

> Qeyd: Bu, çoxfayllı tam Expo layihəsidir (Snack-in tək-fayllı rejimindən fərqli). Əgər
> Snack-də açmaq istəyirsinizsə, Snack-in fayl paneli üzərindən eyni qovluq strukturunu
> yaradıb hər faylın məzmununu köçürə bilərsiniz, amma `npx expo start` ilə lokal işə
> salmaq daha rahatdır.

## Struktur

```
App.js                      — kök komponent, ekran router-i, header/footer
src/theme.js                 — rənglər, radius (əsl saytın dizayn dəyərləri)
src/lib/supabase.js          — Supabase client (AsyncStorage ilə sessiya saxlanması)
src/data/courseData.js       — kurslar/həftələr/dərslər siyahısı (əsl saytdan köçürülüb)
src/data/lessonContent.js    — dərs məzmunu + imtahan sualları (əsl saytdan köçürülüb)
src/context/AppContext.js    — bütün app state və biznes-məntiq (qeydiyyat, giriş, irəliləyiş, imtahan, admin)
src/components/Header.js     — yuxarı naviqasiya paneli
src/components/UI.js         — düymələr, inputlar, kart və s.
src/screens/*                — hər ekran (Home, Course, Register, Login, Dashboard, Modules, Lesson, Admin)
```

## Backend (Supabase) — dəyişməyib

Eyni Supabase layihəsi istifadə olunur (`src/lib/supabase.js` içində URL/anon key əsl
saytdan götürülüb). Cədvəllər:

- **codes** `{ code, course, used, created_at }` — admin tərəfindən yaradılan qeydiyyat kodları
- **registrations** `{ code, name, email, phone, password, course, created_at }` — tələbə qeydiyyatları
- **progress** `{ code, course, done_lessons: jsonb, last_done_date, exam_locks: jsonb, updated_at }` — irəliləyiş
- Admin girişi Supabase Auth (`email`/`password`) ilə olur; yalnız `krml13579@gmail.com`
  admin kimi tanınır (bax `ADMIN_EMAIL` in `src/lib/supabase.js`).

Bu cədvəllər artıq mövcud olduğu üçün əlavə heç nə qurmağa ehtiyac yoxdur — tətbiq birbaşa
işləyəcək.

## Əsl saytdan fərqlər / bilinən məhdudiyyətlər

- **Şriftlər**: Orijinal saytda Google Fonts (Space Grotesk / Manrope) istifadə olunurdu.
  Bu versiyada sadəlik üçün sistem şriftləri işlədilir. Əgər tam eyni görünüş istəyirsinizsə,
  `expo-font` + `@expo-google-fonts/space-grotesk` və `@expo-google-fonts/manrope` əlavə edib
  `App.js`-də yükləyə bilərik.
- **Dərs materialları (PDF)**: `lessonContent.js`-də `material` sahəsi var, amma faktiki PDF
  faylları repoda yox idi (orijinal saytda da bu linklər işə düşmürdü) — buna görə bu versiyada
  həmin sətir sadəcə göstərilir, yükləmə funksional deyil.
- **Dərs məzmunu**: Hazırda yalnız Modul 1 (6 dərs) və Modul 2-nin ilk 3 dərsi üçün tam məzmun
  var — bu, orijinal saytın özündə də belədir (qalan dərslər "tezliklə əlavə olunacaq" mesajı göstərir).
- **Naviqasiya**: React Navigation əvəzinə sadə state-based router istifadə olunub (orijinal
  SPA-nın "route" state-i ilə eyni məntiq) — bu, asan başa düşülən və genişləndirilə bilən bir yanaşmadır.
