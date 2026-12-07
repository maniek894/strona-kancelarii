export type Service = {
  id: string;
  title: string;
  summary: string;
  paragraphs: string[];
  areas: string[];
};

export const services = [
  {
    id: "prawo-administracyjne",
    title: "Prawo administracyjne",
    summary:
      "Pomoc w postępowaniach administracyjnych, w kontaktach z organami administracji publicznej i przy środkach zaskarżenia.",
    paragraphs: [
      "Kancelaria udziela pomocy w sprawach prowadzonych według przepisów postępowania administracyjnego. Dotyczy to kontaktów z organami administracji publicznej oraz środków, które pozwalają zakwestionować rozstrzygnięcie albo sposób prowadzenia sprawy.",
      "Praca zaczyna się od omówienia dokumentów i okoliczności. Na tej podstawie można ocenić, jaki tryb wchodzi w grę i jakie pismo jest na danym etapie potrzebne. Zakres czynności jest ustalany indywidualnie.",
      "Informacje na tej stronie opisują rodzaj spraw, z którymi można się zgłosić. Nie są poradą w konkretnej sprawie i nie przesądzają o wyniku postępowania.",
    ],
    areas: [
      "postępowania przed organami administracji publicznej",
      "omówienie decyzji, postanowień i innych pism organu",
      "przygotowanie pism w toku postępowania",
      "odwołania, zażalenia i wnioski o ponowne rozpatrzenie sprawy",
      "środki zaskarżenia do sądów administracyjnych",
    ],
  },
  {
    id: "prawo-pracy",
    title: "Prawo pracy",
    summary:
      "Pomoc w sprawach stosunku pracy oraz praw i obowiązków pracowników i pracodawców.",
    paragraphs: [
      "Kancelaria pomaga w sprawach dotyczących nawiązania, treści i zakończenia stosunku pracy. Pomoc jest skierowana zarówno do pracowników, jak i do pracodawców.",
      "Każda sprawa wymaga sprawdzenia dokumentów: umowy, wypowiedzenia, świadectwa pracy albo korespondencji stron. Od tego zależy, jakie obowiązki i uprawnienia wchodzą w grę.",
      "Opis poniżej wskazuje przykładowe obszary. Nie oznacza, że każda sprawa pracownicza jest prowadzona w ten sam sposób, ani że określone rozstrzygnięcie jest przesądzone.",
    ],
    areas: [
      "nawiązanie i rozwiązanie stosunku pracy",
      "treść umów o pracę i związanych z nimi porozumień",
      "wynagrodzenie, czas pracy i urlopy",
      "prawa i obowiązki pracownika oraz pracodawcy",
      "spory powstałe na tle zatrudnienia",
    ],
  },
  {
    id: "prawo-medyczne",
    title: "Prawo medyczne",
    summary:
      "Zagadnienia odpowiedzialności medycznej, praw pacjenta oraz relacji między pacjentem a podmiotem leczniczym.",
    paragraphs: [
      "Pomoc obejmuje sprawy, w których pytanie prawne dotyczy świadczenia zdrowotnego, sytuacji pacjenta albo odpowiedzialności związanej z leczeniem.",
      "W tego rodzaju sprawach znaczenie mają dokumentacja, zakres udzielonej informacji i przebieg kontaktu z podmiotem leczniczym. Kancelaria omawia te elementy pod kątem przepisów, bez wcześniejszego założenia o wyniku sprawy.",
      "Poniższe obszary są przykładowe. Przyjęcie sprawy następuje po zapoznaniu się z jej przedmiotem.",
    ],
    areas: [
      "prawa pacjenta, w tym dostęp do dokumentacji medycznej",
      "zgoda na udzielenie świadczenia zdrowotnego",
      "obowiązki informacyjne przy świadczeniu zdrowotnym",
      "odpowiedzialność cywilna związana z leczeniem",
      "relacje i spory między pacjentem a podmiotem leczniczym",
    ],
  },
  {
    id: "prawo-cywilne",
    title: "Prawo cywilne",
    summary:
      "Pomoc w sprawach zobowiązań, umów, odpowiedzialności cywilnej i dochodzenia roszczeń.",
    paragraphs: [
      "Kancelaria pomaga wtedy, gdy sprawa dotyczy umowy, niewykonania zobowiązania, odpowiedzialności cywilnej albo roszczenia, które jedna strona kieruje wobec drugiej.",
      "Pierwszym krokiem jest zwykle odczytanie dokumentów i ustalenie, czego dotyczy żądanie. Dalej można przygotować stanowisko, pismo albo omówić możliwe dalsze kroki. Wynik sprawy zależy od jej okoliczności i od rozstrzygnięcia właściwego organu.",
      "Lista obszarów nie zamyka katalogu spraw cywilnych i nie stanowi zapewnienia prowadzenia każdej z nich.",
    ],
    areas: [
      "zawieranie, treść i wykonywanie umów",
      "niewykonanie lub nienależyte wykonanie zobowiązania",
      "odpowiedzialność cywilna",
      "dochodzenie roszczeń i obrona przed roszczeniami",
      "analiza dokumentów i pism przedsądowych",
    ],
  },
] as const satisfies readonly Service[];

function validateService(service: Service) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(service.id)) {
    throw new Error(`Nieprawidłowy identyfikator usługi: ${service.id}`);
  }
  if (!service.title || !service.summary || service.paragraphs.length === 0 || service.areas.length === 0) {
    throw new Error(`Niekompletny opis usługi: ${service.id}`);
  }
}

const ids = new Set<string>();

for (const service of services) {
  if (ids.has(service.id)) {
    throw new Error(`Powtórzony identyfikator usługi: ${service.id}`);
  }
  ids.add(service.id);
  validateService(service);
}

export function getService(id: string) {
  return services.find((service) => service.id === id) ?? null;
}
