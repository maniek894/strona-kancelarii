# Kancelaria Radcy Prawnego Oliwia Specjalska

Strona kancelarii: Next.js, React, TypeScript i Tailwind CSS. Fonty są pobierane przy budowaniu i serwowane z tej samej domeny. Strona nie ładuje Google Analytics, Map, Meta Pixel, Google Ads ani reCAPTCHA.

## Uruchomienie lokalne

Wymagany jest Node.js 20 albo nowszy.

```bash
npm install
npm run dev
```

Strona działa pod adresem http://localhost:3000.

Produkcyjny podgląd:

```bash
npm run build
npm run start
```

Sprawdzenie kodu:

```bash
npm run lint
```

## Co uzupełnić przed publikacją

Wszystkie brakujące dane są w `src/config/site.ts` i na stronie oznaczone jako `[DO UZUPEŁNIENIA]`.

1. `configuredSiteUrl` albo zmienna `NEXT_PUBLIC_SITE_URL` — pełny adres, na przykład `https://domena.pl`. Bez tego kanoniczne adresy i sitemap wskazują na localhost.
2. `site.phone` — numer w formacie międzynarodowym, na przykład `+48 000 000 000`.
3. `site.email` — adres e-mail kancelarii.
4. `profile` — wykształcenie, przebieg praktyki i numer wpisu, jeżeli mają być publikowane.
5. `administrator` i `dataProtection` — dane do polityki prywatności: administrator, adres do korespondencji, NIP, REGON, inspektor ochrony danych, hosting, poczta, podstawy prawne, okresy przechowywania, odbiorcy i transfer poza EOG.
6. Rok w stopce: `site.copyrightYear`. To rok ochrony praw autorskich, nie rok rozpoczęcia działalności.

Nie wpisuj adresu zamieszkania, jeżeli nie ma być publiczny.

Wzór zmiennej środowiskowej jest w `.env.example`. Po zmianie adresu albo danych zbuduj stronę ponownie.

## Publikacje

Teksty dodaje się w `src/content/articles.ts`, w tablicy `articles`. Pusta tablica jest zamierzona: na stronie nie ma artykułów wymyślonych na potrzeby projektu.

Każdy wpis potrzebuje adresu `slug`, tytułu, daty `RRRR-MM-DD`, kategorii (`Komentarz`, `Zmiana przepisów` albo `Informacja`), krótkiego wprowadzenia i bloków treści (`p`, `h2`, `ul`). Przy budowaniu sprawdzany jest komplet danych. Nowy tekst pojawia się na liście, na stronie głównej i pod adresem `/okiem-radcy-prawnego/slug`.

## Cookies

Decyzja jest zapisywana w `localStorage` pod kluczem `os-cookie-consent` dopiero po wyborze przycisku. Samo pokazanie banera nie jest zgodą. Zapis wygasa po 12 miesiącach. Ustawienia można otworzyć ponownie ze stopki.

Obecnie nie ma kategorii analitycznych ani marketingowych. Gdy takie narzędzie zostanie dodane:

1. dopisz kategorię w `src/config/cookies.ts`,
2. zwiększ `CONSENT_VERSION`,
3. uruchamiaj skrypt tylko wtedy, gdy `hasCategory` zwróci prawdę dla tej kategorii.

Starsza zgoda „Akceptuj wszystkie” nie obejmuje nowej kategorii.

## Wdrożenie

Strona buduje się do zwykłych plików HTML. Na OVH wystarczy hosting WWW (Apache). Sama domena nie trzyma plików — w panelu OVH domena musi być podpięta do hostingu.

1. Uzupełnij dane i adres `NEXT_PUBLIC_SITE_URL`, na przykład `https://twoja-domena.pl`.
2. Uruchom `npm run build`. Gotowe pliki są w katalogu `out`.
3. Wgraj **zawartość** `out` (razem z `.htaccess`) do katalogu `www` hostingu OVH, przez FTP albo menedżer plików.
4. W OVH włącz certyfikat SSL i przekierowanie HTTP na HTTPS.
5. Sprawdź, czy hosting ustawia własne cookies albo logi. Jeżeli tak, dopisz je w polityce prywatności i polityce cookies.
6. Zweryfikuj politykę prywatności przed publikacją. Dokument jest projektem, nie gotową opinią prawną.
7. Po wdrożeniu sprawdź `/sitemap.xml`, `/robots.txt` i podgląd linku w mediach społecznościowych.

Nagłówki bezpieczeństwa są w `public/.htaccess`: blokada osadzania strony w ramce, `nosniff`, polityka referrera, ograniczona polityka uprawnień i Content-Security-Policy.

## Zdjęcia

W `public/images/oliwia-specjalska.jpg` jest portret radcy prawnego. Zdjęcie jest na stronie głównej i na stronie O kancelarii.
