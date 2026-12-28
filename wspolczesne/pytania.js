// Temat: {id, nr (numer zagadnienia z listy), n (nazwa), o (opis), m (materiał, HTML), q (pytania)}
// Pytanie: [treść, [poprawna, zła, zła, zła], wyjaśnienie]. Aplikacja sama miesza odpowiedzi.
window.WSP={TEMATY:[
{id:'paradygmat',nr:1,n:'Paradygmaty',o:'Burrell i Morgan, cztery sposoby badania organizacji',
m:`<p>Paradygmat to zestaw podstawowych założeń o tym, jaka jest rzeczywistość i jak ją badać. Pojęcie spopularyzował Thomas Kuhn. Gibson Burrell i Gareth Morgan (1979) wyróżnili cztery paradygmaty w teorii organizacji.</p>
<h3>Dwa pytania, z których powstaje podział</h3>
<ul><li><b>Jaka jest rzeczywistość?</b> Obiektywizm: istnieje niezależnie od ludzi i można ją zmierzyć. Subiektywizm: tworzą ją ludzie przez swoje działania i interpretacje.</li><li><b>Jakie są relacje społeczne?</b> Regulacja: współpraca, stabilność, stopniowe ulepszanie. Radykalna zmiana: konflikt, nierówności, potrzeba przebudowy.</li></ul>
<table><tr><th></th><th>Obiektywizm</th><th>Subiektywizm</th></tr><tr><td>Regulacja</td><td><b>Funkcjonalizm</b></td><td><b>Interpretatywizm</b></td></tr><tr><td>Radykalna zmiana</td><td><b>Radykalny strukturalizm</b></td><td><b>Radykalny humanizm</b></td></tr></table>
<h3>Co robi badacz</h3>
<ul><li><b>Funkcjonalizm:</b> szuka prawidłowości, mierzy, daje zalecenia. Przykład: ankieta na 500 osobach o wpływie premii na wydajność.</li><li><b>Interpretatywizm:</b> opisuje, jak ludzie nadają sens organizacji. Przykład: wywiady i obserwacja kultury w startupie.</li><li><b>Radykalny strukturalizm:</b> pokazuje niesprawiedliwe struktury i nierówności. Przykład: systemowo gorsza pozycja kobiet na rynku pracy.</li><li><b>Radykalny humanizm:</b> bada, co ogranicza świadomość i wolność jednostki. Przykład: pracownicy, którzy uznali ciągłe nadgodziny za swój własny wybór.</li></ul>
<p class="pul">Pułapka: oba radykalne nurty chcą zmiany. Strukturalizm patrzy na obiektywne struktury, humanizm na świadomość jednostki. W teorii organizacji dominuje funkcjonalizm.</p>`,
q:[
['Czym jest paradygmat?',['Zestawem założeń o rzeczywistości i jej badaniu','Techniką zbierania danych w badaniach ilościowych','Zbiorem procedur, według których działa organizacja','Hipotezą, która została potwierdzona w wielu badaniach'],'Paradygmat stoi wyżej niż metoda czy hipoteza. Określa, co w ogóle uznajemy za rzeczywistość i jak można ją poznać.'],
['Badacz rozsyła ankietę do 800 pracowników i statystycznie sprawdza, czy praca zdalna zwiększa wydajność. W którym paradygmacie działa?',['Funkcjonalistycznym','Interpretatywnym','Radykalnego humanizmu','Radykalnego strukturalizmu'],'Pomiar, duża próba i szukanie prawidłowości wskazują na funkcjonalizm (obiektywizm i regulacja).'],
['Badaczka przez pół roku pracuje w firmie i opisuje, jakie znaczenie pracownicy nadają codziennym rytuałom. To przykład paradygmatu:',['interpretatywnego','funkcjonalistycznego','radykalnego strukturalizmu','radykalnego humanizmu'],'Znaczenia nadawane przez ludzi i obserwacja od środka to interpretatywizm (subiektywizm i regulacja).'],
['Badanie pokazuje, że struktura awansów trwale dyskryminuje kobiety, i wzywa do jej przebudowy. Który to paradygmat?',['Radykalny strukturalizm','Radykalny humanizm','Funkcjonalizm','Interpretatywizm'],'Obiektywnie istniejąca struktura i potrzeba głębokiej zmiany to radykalny strukturalizm.'],
['Co łączy radykalny humanizm z interpretatywizmem?',['Subiektywne spojrzenie na rzeczywistość','Dążenie do zachowania stabilności','Przekonanie, że konflikt klasowy jest obiektywny','Opieranie się na pomiarach i statystyce'],'Oba nurty uznają, że rzeczywistość społeczną tworzą ludzie. Różni je stosunek do zmiany.'],
['Co łączy funkcjonalizm z radykalnym strukturalizmem?',['Przekonanie, że rzeczywistość organizacji istnieje obiektywnie','Przekonanie, że relacje społeczne opierają się na zgodzie','Skupienie na uczuciach i świadomości jednostki','Przekonanie, że ogólnych prawidłowości nie da się odkryć'],'Oba leżą po stronie obiektywizmu. Funkcjonalizm zakłada współpracę, radykalny strukturalizm konflikt.'],
['Subiektywizm połączony z regulacją daje paradygmat:',['interpretatywny','radykalnego humanizmu','funkcjonalistyczny','radykalnego strukturalizmu'],'Subiektywizm i radykalna zmiana dałyby radykalny humanizm.'],
['Badacz pokazuje, że pracownicy sami uwierzyli w ideologię ciągłej dostępności i przestali widzieć, że ich ogranicza. Do którego paradygmatu to pasuje?',['Radykalnego humanizmu','Radykalnego strukturalizmu','Interpretatywnego','Funkcjonalistycznego'],'W centrum jest świadomość jednostki i jej uwolnienie od ograniczeń, których sama nie dostrzega.'],
['Który paradygmat dominuje w teorii organizacji?',['Funkcjonalizm','Interpretatywizm','Radykalny humanizm','Radykalny strukturalizm'],'Teoria organizacji jest blisko praktyki zarządzania, więc przeważa podejście nastawione na pomiar i usprawnianie.']
]},
{id:'gantt',nr:2,n:'Wykres Gantta',o:'Elementy, zastosowanie, kamienie milowe',
m:`<p>Wykres Gantta pokazuje zadania na osi czasu. Zestawia prace wykonane z czasem, który na nie zaplanowano. Stworzył go Henry Gantt około 1910 roku. Był asystentem Taylora, więc narzędzie należy do klasycznego nurtu naukowego zarządzania. Używa się go do dziś w zarządzaniu projektami.</p>
<h3>Elementy</h3>
<ul><li>lista zadań w wierszach i oś czasu w poziomie</li><li>paski, których długość oznacza czas trwania zadania</li><li>daty rozpoczęcia i zakończenia</li><li>zależności między zadaniami</li><li><b>kamienie milowe</b>, czyli ważne punkty kontrolne, na przykład „projekt zatwierdzony”</li><li>osoby przypisane do zadań</li></ul>
<h3>Zastosowanie</h3><p>Organizacja szkolenia, budowa domu, kampania reklamowa, wdrożenie systemu. Sprawdza się tam, gdzie zadania można z góry rozpisać. W metodyce Waterfall powstaje w fazie planowania jako harmonogram.</p>
<h3>Zalety i ograniczenia</h3><p>Jest czytelny, pokazuje opóźnienia i zadania równoległe. Przy bardzo wielu zadaniach traci czytelność, a przy częstych zmianach trzeba go stale poprawiać. Nie pokazuje sam z siebie jakości ani kosztów.</p>
<p class="pul">Pułapka: kamień milowy to moment. Zadanie ma czas trwania, kamień milowy go nie ma.</p>`,
q:[
['Do czego służy wykres Gantta?',['Do planowania i śledzenia zadań na osi czasu','Do szukania przyczyn wad produktu','Do oceny strategii w czterech perspektywach','Do porównania produktów i rynków firmy'],'Przyczyny wad pokazuje diagram Ishikawy, cztery perspektywy ma BSC, a produkty i rynki macierz Ansoffa.'],
['Co oznacza długość paska na wykresie Gantta?',['Czas trwania zadania','Koszt wykonania zadania','Ważność zadania dla klienta','Liczbę osób w zespole'],'Oś pozioma to czas, więc długość paska mówi, ile zadanie trwa.'],
['Z którym nurtem związany był Henry Gantt?',['Z naukowym zarządzaniem','Ze szkołą stosunków międzyludzkich','Z podejściem systemowym','Ze szkołą zasobową'],'Gantt był asystentem Taylora.'],
['Który element harmonogramu budowy domu jest kamieniem milowym?',['Odbiór stanu surowego','Murowanie ścian przez trzy tygodnie','Ekipa hydraulików','Budżet na materiały'],'Kamień milowy to ważny punkt kontrolny w czasie. Murowanie jest zadaniem, bo trwa.'],
['Do czego wykres Gantta nadaje się najlepiej?',['Do wdrożenia, w którym znamy zadania, terminy i kolejność','Do zbadania, co klient myśli i czuje','Do ustalenia, które zasoby firmy są rzadkie','Do rozpoznania potrzeb pracowników'],'Gantt działa dobrze, gdy prace da się rozpisać z góry.'],
['Dwa paski na wykresie Gantta nachodzą na siebie w czasie. Co to znaczy?',['Zadania są wykonywane równolegle','Jedno z zadań jest opóźnione','Zadania mają ten sam budżet','Jedno zadanie zastąpiło drugie'],'Nakładanie się na osi czasu oznacza pracę w tym samym okresie.'],
['W której fazie projektu Waterfall zwykle powstaje wykres Gantta?',['W planowaniu','W inicjacji','W realizacji','W zamknięciu'],'W planowaniu tworzy się szczegółowy plan, strukturę prac (WBS), harmonogram i kosztorys.'],
['Co jest ograniczeniem wykresu Gantta?',['Przy częstych zmianach planu trzeba go stale aktualizować','Nie pozwala zaznaczyć terminu zakończenia zadania','Nie pokazuje kolejności zadań','Można go stosować tylko w produkcji'],'Terminy i kolejność to jego podstawowe elementy, a stosuje się go w projektach wszelkiego rodzaju.']
]},
{id:'metafory',nr:3,n:'Metafory organizacji',o:'Osiem obrazów organizacji według Morgana',
m:`<p>Metafora organizacji to opisanie jej przez podobieństwo do czegoś znanego. Gareth Morgan opisał osiem metafor w książce „Images of Organization” (1986). Każda uwypukla jedne cechy i ukrywa inne. Dlatego warto patrzeć na firmę przez kilka naraz.</p>
<table><tr><th>Metafora</th><th>Na co patrzy</th><th>Przykład</th></tr>
<tr><td><b>Maszyna</b></td><td>procedury, hierarchia, powtarzalność</td><td>fast food, linia produkcyjna</td></tr>
<tr><td><b>Organizm</b></td><td>otoczenie, przystosowanie, cykl życia</td><td>firma zmieniająca ofertę po zmianie rynku</td></tr>
<tr><td><b>Mózg</b></td><td>informacja, uczenie się, samoorganizacja</td><td>firma technologiczna, która uczy się na danych</td></tr>
<tr><td><b>Kultura</b></td><td>wartości, rytuały, symbole, język</td><td>firma z silnymi wspólnymi zwyczajami</td></tr>
<tr><td><b>System polityczny</b></td><td>interesy, władza, koalicje, konflikty</td><td>spór działów o budżet</td></tr>
<tr><td><b>Psychiczne więzienie</b></td><td>schematy myślowe, lęki, nieświadomość</td><td>zarząd uwięziony w dawnym sukcesie</td></tr>
<tr><td><b>Przepływ i transformacja</b></td><td>ciągła zmiana, chaos, samoorganizacja</td><td>branża, w której nic nie jest stałe</td></tr>
<tr><td><b>Narzędzie dominacji</b></td><td>wyzysk, nierówne korzyści</td><td>fabryka z niebezpiecznymi warunkami pracy</td></tr></table>
<h3>Zalety i wady</h3>
<ul><li><b>Maszyna:</b> daje sprawność i przewidywalność w stabilnych warunkach. Źle znosi zmiany i traktuje ludzi jak trybiki.</li><li><b>Organizm:</b> zwraca uwagę na otoczenie. Zakłada, że wszystkie części zgodnie współpracują, więc gubi konflikty.</li><li><b>Mózg:</b> wspiera uczenie się. Pomija władzę i opór przed zmianą.</li><li><b>Kultura:</b> pokazuje znaczenie wartości. Może prowadzić do manipulowania ludźmi.</li><li><b>System polityczny:</b> ujawnia interesy. Może wywołać podejrzliwość wobec wszystkich.</li></ul>
<p class="pul">Pułapka: metafora to sposób opisu, który łatwo zmienić. Paradygmat to głębokie założenie o naturze rzeczywistości.</p>`,
q:[
['Co daje używanie metafor w analizie organizacji?',['Pokazuje wybrane cechy firmy przez porównanie','Pozwala dokładnie zmierzyć wydajność pracowników','Zastępuje badania prowadzone w organizacji','Daje jeden pełny i obiektywny opis firmy'],'Każda metafora jest częściowa. Coś podkreśla i coś pomija.'],
['Bar szybkiej obsługi ma instrukcję na każdą czynność i łatwo wymienia pracowników. Która metafora pasuje najlepiej?',['Maszyna','Organizm','Kultura','Mózg'],'Procedury, powtarzalność i wymienne części to metafora maszyny.'],
['Działy sprzedaży i produkcji tworzą koalicje, żeby przejąć większą część budżetu. To obraz organizacji jako:',['systemu politycznego','organizmu','maszyny','mózgu'],'Interesy, władza i koalicje są w centrum metafory politycznej.'],
['Zarząd odrzuca sygnały o zmianie rynku, bo tkwi w przekonaniach z czasów dawnego sukcesu. Która to metafora?',['Psychiczne więzienie','Narzędzie dominacji','Przepływ i transformacja','System polityczny'],'Ludzi więżą ich własne schematy myślowe.'],
['Która metafora najmocniej podkreśla przystosowanie do otoczenia i cykl życia?',['Organizm','Maszyna','Psychiczne więzienie','Kultura'],'Organizm żyje dzięki wymianie z otoczeniem, rodzi się, rośnie i starzeje.'],
['Co jest główną wadą organizacji zarządzanej jak maszyna?',['Trudno dostosowuje się do zmian','Nie ma w niej jasnych zasad','Nie osiąga powtarzalnych wyników','Brakuje w niej podziału pracy'],'Jasne zasady, powtarzalność i podział pracy to jej mocne strony w stabilnym otoczeniu.'],
['Firma zbiera dane, wyciąga wnioski z błędów i podważa własne założenia. Która metafora pasuje?',['Mózg','Maszyna','Narzędzie dominacji','System polityczny'],'Przetwarzanie informacji i uczenie się to metafora mózgu.'],
['Korporacja osiąga zyski kosztem zdrowia pracowników w fabrykach. To metafora:',['narzędzia dominacji','psychicznego więzienia','systemu politycznego','organizmu'],'Ta metafora pokazuje wyzysk i nierówny podział korzyści.'],
['Co pomija metafora organizmu?',['Konflikty interesów wewnątrz organizacji','Wpływ otoczenia na organizację','Potrzebę przystosowania się','Etapy rozwoju organizacji'],'Zakłada harmonijną współpracę części. Otoczenie, przystosowanie i cykl życia są w jej centrum.'],
['Kto opisał osiem metafor organizacji?',['Gareth Morgan','Peter Drucker','Max Weber','Peter Senge'],'Książka „Images of Organization” z 1986 roku. Morgan jest też współautorem podziału na paradygmaty.']
]},
{id:'mbo',nr:4,n:'Zarządzanie przez cele',o:'MBO, SMART, kaskadowanie, powiązania',
m:`<p>Zarządzanie przez cele (ZPC, MBO) polega na uzgodnieniu mierzalnych celów i rozliczaniu z wyników. Przełożony nie musi wskazywać szczegółowego sposobu wykonania. Kontrolę z góry zastępuje samokontrola pracownika.</p>
<h3>Kto jest kim</h3>
<ul><li><b>Peter Drucker:</b> opisał koncepcję w „Praktyce zarządzania” (1954)</li><li><b>Alfred P. Sloan</b> (General Motors): pierwszy ją wdrożył</li><li><b>Harold Smiddy</b> (General Electric): pierwszy użył nazwy</li></ul>
<h3>SMART</h3>
<ul><li><b>S</b>pecific: konkretny</li><li><b>M</b>easurable: mierzalny</li><li><b>A</b>chievable: osiągalny</li><li><b>R</b>ealistic: realistyczny</li><li><b>T</b>ime bound: określony w czasie</li></ul>
<p>Przykład: „Zwiększyć liczbę faktur obsługiwanych dziennie do 150 do 1 października, przy koszcie do 500 dolarów”.</p>
<h3>Cel a standard</h3><p>Cel opisuje wynik do osiągnięcia w danym czasie. Standard dotyczy czynności, którą trzeba wykonywać regularnie, na przykład noszenia kasku.</p>
<h3>Kaskadowanie celów</h3><p>Cele organizacji rozpisuje się na działy, a potem na pojedynczych pracowników.</p>
<h3>Osiem obszarów Druckera</h3><p>Pozycja rynkowa, innowacyjność, produktywność, zasoby fizyczne i finansowe, rentowność, wydajność i rozwój menedżerów, wydajność i postawa pracowników, odpowiedzialność publiczna.</p>
<h3>Powiązania</h3><p>MBO wsparło szkołę planistyczną w zarządzaniu strategicznym (m.in. macierz Ansoffa, 1957). Dziś łączy się z zarządzaniem wydajnością (Performance Management) i z BSC.</p>
<p class="pul">Pułapka: Drucker opisał, Sloan wdrożył, Smiddy nazwał.</p>`,
q:[
['Na czym polega zarządzanie przez cele?',['Na uzgodnieniu mierzalnych celów i ocenie wyników','Na dokładnym opisaniu każdego ruchu pracownika','Na podziale projektu na krótkie sprinty','Na porównywaniu firmy z liderem branży'],'Opis ruchów to naukowe zarządzanie, sprinty to Scrum, a porównanie z liderem to benchmarking.'],
['Kto jako pierwszy wdrożył zarządzanie przez cele w firmie?',['Alfred P. Sloan w General Motors','Harold Smiddy w General Electric','Peter Drucker w IBM','Robert Kaplan w Fordzie'],'Smiddy pierwszy użył nazwy, a Drucker opisał koncepcję.'],
['Który cel spełnia zasady SMART?',['Zwiększyć sprzedaż online o 10% do 30 czerwca','Być najlepszą firmą w branży','Znacznie poprawić obsługę klientów','Pracować wydajniej niż w zeszłym roku'],'Ma konkretny obszar, miarę i termin. Pozostałych nie da się jednoznacznie rozliczyć.'],
['Którego elementu SMART brakuje w celu „Zatrudnić pięciu nowych programistów”?',['Określenia w czasie','Mierzalności','Konkretności','Żadnego'],'Wiadomo kogo i ilu, ale nie wiadomo do kiedy.'],
['Co jest standardem, a nie celem?',['Codzienne noszenie kasku na terenie zakładu','Obniżenie liczby reklamacji o 20% do grudnia','Wejście na rynek czeski w tym roku','Skrócenie czasu dostawy do dwóch dni do maja'],'Standard to czynność wykonywana stale. Pozostałe odpowiedzi opisują wynik i termin.'],
['Na czym polega kaskadowanie celów?',['Na przełożeniu celów firmy na cele działów i pracowników','Na realizowaniu etapów projektu jeden po drugim','Na podnoszeniu celów co kwartał','Na wyborze celów przez głosowanie załogi'],'Etapy jeden po drugim to model kaskadowy (Waterfall). Nazwa podobna, sens inny.'],
['Czym Drucker chciał zastąpić zarządzanie przez przymus?',['Zarządzaniem przez samokontrolę','Zarządzaniem przez jakość','Zarządzaniem przez rywalizację','Zarządzaniem przez procedury'],'Pracownik zna cele i sam pilnuje, na ile je realizuje.'],
['Dlaczego MBO daje pracownikom swobodę?',['Znają oczekiwany wynik, a sposób wybierają sami','Nie są rozliczani z efektów swojej pracy','Dostają cele ogólne, bez miar i terminów','Ustalają cele niezależnie od celów całej firmy'],'Rozliczenie z wyników zostaje, cele są mierzalne i wynikają z celów firmy.'],
['Z którą koncepcją MBO jest współcześnie najmocniej powiązane?',['Z zarządzaniem wydajnością','Z teorią zależności od zasobów','Z badaniami w Hawthorne','Z biurokracją Webera'],'Systemy ocen i zarządzania wydajnością opierają się na mierzalnych celach.']
]},
{id:'bsc',nr:5,n:'Zrównoważona karta wyników',o:'BSC, cztery perspektywy, wskaźniki',
m:`<p>Zrównoważona karta wyników (Balanced Scorecard, BSC) to narzędzie zarządzania strategicznego. Mierzy wyniki firmy w czterech perspektywach i przekłada strategię na konkretne wskaźniki. Opracowali ją Robert Kaplan i David Norton. Nazwa pojawiła się w Harvard Business Review w 1992 roku.</p>
<table><tr><th>Perspektywa</th><th>O co pyta</th><th>Wskaźniki</th></tr>
<tr><td><b>Finansowa</b></td><td>Jak strategia wpływa na kondycję ekonomiczną?</td><td>ROI, rentowność, płynność, wzrost sprzedaży</td></tr>
<tr><td><b>Klientów</b></td><td>Jak widzą nas klienci?</td><td>satysfakcja, udział w rynku, utrzymanie klientów</td></tr>
<tr><td><b>Procesów wewnętrznych</b></td><td>Które procesy tworzą wartość?</td><td>czas realizacji, koszt, jakość, udział nowych produktów w sprzedaży</td></tr>
<tr><td><b>Rozwoju</b> (uczenia się)</td><td>Czy budujemy podstawy na przyszłość?</td><td>satysfakcja i rotacja pracowników, przychód na pracownika</td></tr></table>
<p>W środku stoją wizja i strategia. Procesy wewnętrzne dzielą się na innowacyjne, operacyjne i posprzedażowe.</p>
<h3>Jak to się łączy</h3><p>Perspektywy tworzą łańcuch przyczyn i skutków. Przykład: szkolenie kelnerów (rozwój), szybsza obsługa (procesy), zadowoleni goście (klienci), wyższy przychód (finanse).</p>
<h3>Zalety</h3><p>Wspiera realizację strategii, ma zrozumiałe wskaźniki, pokazuje firmę z kilku stron i zależności między wskaźnikami. Działa dla całej firmy i dla działów. Powstała dla firm nastawionych na zysk, dziś używają jej też organizacje non profit i sektor publiczny.</p>
<p class="pul">Pułapka: rotacja pracowników to perspektywa rozwoju, a utrzymanie klientów to perspektywa klientów. Udział nowych produktów w sprzedaży należy do procesów wewnętrznych (innowacyjnych).</p>`,
q:[
['Do czego służy zrównoważona karta wyników?',['Do przełożenia strategii na wskaźniki','Do rozpisania zadań projektu na osi czasu','Do wskazania najważniejszych przyczyn wad','Do wyboru między starym a nowym rynkiem'],'Zadania na osi czasu pokazuje wykres Gantta, a wybór rynków macierz Ansoffa.'],
['Kto opracował Balanced Scorecard?',['Kaplan i Norton','Hamel i Prahalad','Peters i Waterman','Burrell i Morgan'],'Hamel i Prahalad to kluczowe kompetencje, a Burrell i Morgan paradygmaty.'],
['Rotacja pracowników to wskaźnik z perspektywy:',['rozwoju','klientów','finansowej','procesów wewnętrznych'],'Pracownicy i ich umiejętności to podstawa długoterminowego rozwoju.'],
['Firma mierzy, jaki procent klientów wraca z kolejnym zamówieniem. Która to perspektywa?',['Klientów','Finansowa','Rozwoju','Procesów wewnętrznych'],'Utrzymanie klientów to typowy wskaźnik perspektywy klientów.'],
['Średni czas realizacji zamówienia w magazynie należy do perspektywy:',['procesów wewnętrznych','rozwoju','finansowej','klientów'],'Mierzy sprawność procesu wewnątrz firmy. Klient odczuwa skutek, ale wskaźnik opisuje proces.'],
['ROI i płynność opisują perspektywę:',['finansową','procesów wewnętrznych','rozwoju','klientów'],'To mierniki kondycji ekonomicznej.'],
['Dlaczego karta nazywa się zrównoważona?',['Obok wyników finansowych uwzględnia też niefinansowe','Każdy dział dostaje taki sam budżet','Koszty muszą być równe przychodom','Wszystkie wskaźniki mają tę samą wartość'],'Same finanse pokazują przeszłość. Pozostałe perspektywy mówią, skąd wezmą się przyszłe wyniki.'],
['Który łańcuch przyczyn i skutków jest zgodny z logiką BSC?',['Szkolenia, lepszy proces, zadowolony klient, wyższy zysk','Wyższy zysk, zadowolony klient, lepszy proces, szkolenia','Zadowolony klient, szkolenia, wyższy zysk, lepszy proces','Lepszy proces, wyższy zysk, szkolenia, zadowolony klient'],'Rozwój wspiera procesy, procesy dają wartość klientom, a klienci przynoszą wynik finansowy.'],
['Gdzie można stosować BSC?',['W firmach, organizacjach non profit i sektorze publicznym','Tylko w spółkach giełdowych','Tylko na poziomie całej firmy, nigdy w działach','Wyłącznie w przedsiębiorstwach produkcyjnych'],'Powstała dla firm nastawionych na zysk, potem przyjęła się szerzej. Działa też na poziomie działów.']
]},
{id:'porter',nr:6,n:'Przewaga konkurencyjna i Porter',o:'Trzy strategie z przykładami',
m:`<p><b>Konkurencyjność</b> to umiejętność planowania, tworzenia i sprzedawania produktu atrakcyjniejszego niż u konkurencji. <b>Przewaga konkurencyjna</b> to lepsza pozycja wobec konkurentów. Jest względna, czyli zawsze liczy się w porównaniu z innymi. Widać ją w jakości, cenie, obsłudze albo pełniejszym zaspokojeniu potrzeb.</p>
<h3>Strategie Portera (1980)</h3>
<table><tr><th>Strategia</th><th>Na czym polega</th><th>Przykłady</th></tr>
<tr><td><b>Przywództwo kosztowe</b></td><td>najniższe koszty dzięki skali, standaryzacji i kontroli wydatków</td><td>Biedronka, Ryanair, IKEA, Pepco</td></tr>
<tr><td><b>Zróżnicowanie</b></td><td>produkt odbierany jako wyjątkowy, za który klient płaci więcej</td><td>Apple, Starbucks, Tesla</td></tr>
<tr><td><b>Koncentracja</b> (nisza)</td><td>skupienie na wąskiej grupie klientów</td><td>InPost, W.Kruk, 11 bit studios</td></tr></table>
<h3>Trzy podejścia do przewagi</h3>
<ul><li><b>tradycyjne:</b> czynniki rynkowe i bezpośrednie źródła konkurencyjności (Porter)</li><li><b>nowe:</b> innowacje i przedsiębiorczość</li><li><b>zasobowe:</b> własne zasoby firmy rozwijane w długim okresie</li></ul>
<p class="pul">Pułapka: w przywództwie kosztowym przewagą są niskie koszty, a nie niska cena. Firma z niskimi kosztami może obniżyć cenę albo zostawić sobie wyższą marżę.</p>`,
q:[
['Co jest źródłem przewagi w przywództwie kosztowym?',['Niższe koszty niż u konkurentów','Najniższa cena na rynku, nawet ze stratą','Najbogatsza oferta dodatków','Skupienie na najbogatszych klientach'],'Cenę firma ustala sama. Trwałą przewagę dają niskie koszty.'],
['Linia lotnicza rezygnuje z darmowych posiłków, ma jeden typ samolotu i skraca postoje. Którą strategię stosuje?',['Przywództwo kosztowe','Zróżnicowanie','Koncentrację na niszy','Dywersyfikację'],'Standaryzacja i cięcie dodatków obniżają koszt jednostkowy.'],
['Klienci płacą więcej, bo marka kojarzy się im z wyjątkowym projektem i jakością. To strategia:',['zróżnicowania','przywództwa kosztowego','penetracji rynku','kaskadowania'],'Produkt jest postrzegany jako lepszy lub inny, więc uzasadnia wyższą cenę.'],
['Firma szyje wyłącznie buty dla osób uprawiających wspinaczkę. Którą strategię stosuje?',['Koncentrację','Przywództwo kosztowe na szerokim rynku','Zróżnicowanie na masowym rynku','Penetrację rynku'],'Wybiera wąski segment i dopasowuje się do jego potrzeb.'],
['Które trzy strategie wyróżnił Porter?',['Przywództwo kosztowe, zróżnicowanie, koncentrację','Penetrację, rozwój rynku, dywersyfikację','Architekturę, reputację, innowacyjność','Planowanie, realizację, kontrolę'],'Penetracja i dywersyfikacja to strategie Ansoffa, a architektura i reputacja to zdolności z modelu Kaya.'],
['Dlaczego duża skala sprzyja przywództwu kosztowemu?',['Koszty stałe rozkładają się na więcej sztuk','Klienci chętniej płacą wyższą cenę','Firma może zrezygnować ze standaryzacji','Produkt staje się trudniejszy do skopiowania'],'Do tego dochodzi efekt uczenia się: im więcej firma produkuje, tym sprawniej to robi.'],
['Co to znaczy, że przewaga konkurencyjna jest względna?',['Ocenia się ją w porównaniu z konkurentami','Zależy tylko od opinii zarządu','Trwa najwyżej jeden rok','Nie da się jej w żaden sposób zauważyć'],'Ta sama jakość może dawać przewagę na jednym rynku i nie dawać jej na innym.'],
['Producent zegarków premium sprzedaje limitowane serie kolekcjonerom. Które strategie łączy?',['Koncentrację i zróżnicowanie','Koncentrację i przywództwo kosztowe','Przywództwo kosztowe i penetrację rynku','Standaryzację i masową sprzedaż'],'Wąski segment i wyjątkowy produkt to zróżnicowanie w niszy.'],
['Podejście, które szuka przewagi w rozwijanych latami zasobach firmy, to podejście:',['zasobowe','tradycyjne','kosztowe','sytuacyjne'],'Tradycyjne patrzy na czynniki rynkowe, nowe na innowacje i przedsiębiorczość.']
]},
{id:'zasoby',nr:7,n:'Szkoła zasobowa i VRIN',o:'RBV, kluczowe kompetencje, Kay, akumulacja',
m:`<p>Szkoła zasobowa (resource-based view, RBV) szuka źródła przewagi wewnątrz firmy, w jej zasobach i kompetencjach. Pojęcie wprowadził Birger Wernerfelt (1984). Ważną prekursorką była Edith Penrose, a Jay Barney (1991) rozwinął koncepcję.</p>
<h3>VRIN, czyli zasób strategiczny</h3>
<ul><li><b>V</b>aluable: cenny</li><li><b>R</b>are: rzadki</li><li><b>I</b>nimitable: trudny do skopiowania</li><li><b>N</b>on-substitutable: bez substytutów</li></ul>
<p>Zasób musi spełnić wszystkie cztery warunki. Przykłady: silna marka, unikalna technologia, know-how zespołu, kultura organizacyjna.</p>
<p><b>Zasoby krytyczne</b> są niezbędne do działania, ale nie muszą dawać przewagi. Przykłady: surowce, licencje, zwykłe systemy IT.</p>
<h3>Kluczowe kompetencje (Hamel i Prahalad, 1990)</h3>
<p>Firma jest jak drzewo. Korzenie to kluczowe kompetencje, pień to produkty kluczowe, gałązki to jednostki biznesowe, a liście i owoce to produkty końcowe. Trzy testy kompetencji: otwiera wiele rynków, daje wartość klientowi, jest trudna do skopiowania.</p>
<h3>Akumulacja zasobów (Dierickx i Cool, 1989)</h3>
<p>Zasób strategiczny buduje się latami. W metaforze wanny poziom wody to zasób, kran to inwestycje, a odpływ to starzenie się zasobu. Co chroni przed kopiowaniem:</p>
<ul><li>kto ma dużo, temu łatwiej o więcej (asset mass efficiencies)</li><li>czasu nie da się nadrobić pieniędzmi (time compression diseconomies)</li><li>zasoby zależą od siebie (asset interconnectedness)</li><li>nie wiadomo, co dokładnie daje sukces (causal ambiguity)</li></ul>
<h3>Model Kaya</h3><p>Trzy zdolności wyróżniające: architektura relacji, reputacja, innowacyjność. Muszą być trwałe, a zysk z nich ma trafiać do firmy.</p>
<h3>Uwaga na podobną nazwę</h3><p>Teoria <b>zależności od zasobów</b> (Pfeffer i Salancik, lata 70.) mówi, że organizacja zależy od zasobów z otoczenia. RBV patrzy na zasoby własne.</p>
<p class="pul">Pułapka: Porter zaczyna od otoczenia i pozycji na rynku. Szkoła zasobowa zaczyna od wnętrza firmy.</p>`,
q:[
['Gdzie szkoła zasobowa szuka źródła przewagi konkurencyjnej?',['We własnych zasobach i kompetencjach firmy','W strukturze branży i sile dostawców','W decyzjach państwa i regulacjach','W niskich cenach konkurentów'],'Punktem wyjścia jest firma i to, co posiada.'],
['Co oznacza litera I w skrócie VRIN?',['Trudny do imitacji','Innowacyjny','Inwestycyjny','Istotny dla klienta'],'Inimitable. Pozostałe litery to valuable, rare i non-substitutable.'],
['Firma ma standardowy program księgowy, bez którego nie może działać. Ten sam program ma każdy konkurent. To zasób:',['krytyczny','strategiczny','spełniający VRIN','wyróżniający'],'Jest niezbędny, ale nie jest rzadki, więc nie daje przewagi.'],
['Który zasób najpewniej spełnia warunki VRIN?',['Budowana przez 30 lat reputacja marki','Nowe laptopy dla całego zespołu','Lokal wynajęty w centrum miasta','Licencja na popularny program biurowy'],'Reputacji nie da się kupić ani szybko skopiować. Pozostałe rzeczy są dostępne dla konkurencji.'],
['Zasób jest cenny i rzadki, ale konkurenci mogą go zastąpić innym rozwiązaniem. Którego warunku VRIN nie spełnia?',['Braku substytutów','Wartości','Rzadkości','Żadnego, jest strategiczny'],'Chodzi o N, czyli non-substitutable. Zasób strategiczny musi spełnić wszystkie cztery warunki.'],
['W metaforze drzewa Hamela i Prahalada korzenie to:',['kluczowe kompetencje','produkty końcowe','jednostki biznesowe','produkty kluczowe'],'Produkty kluczowe to pień, jednostki biznesowe to gałązki, a produkty końcowe to liście i owoce.'],
['Który warunek musi spełnić kluczowa kompetencja według Hamela i Prahalada?',['Otwierać dostęp do wielu rynków','Być zapisana w procedurach firmy','Dotyczyć tylko jednego produktu','Dawać się szybko kupić na rynku'],'Pozostałe dwa warunki to wartość dla klienta i trudność w skopiowaniu.'],
['Konkurent podwaja budżet na marketing, ale w rok nie zbuduje reputacji, na którą inni pracowali dekadę. Który mechanizm to opisuje?',['Czasu nie da się nadrobić pieniędzmi','Zasoby zależą od siebie nawzajem','Nie wiadomo, co daje sukces','Kto ma dużo, temu łatwiej o więcej'],'To time compression diseconomies z koncepcji Dierickxa i Coola.'],
['Które trzy zdolności wyróżniające wskazał John Kay?',['Architekturę relacji, reputację, innowacyjność','Koszty, zróżnicowanie, koncentrację','Wartość, rzadkość, substytucję','Strategię, strukturę, systemy'],'Koszty, zróżnicowanie i koncentracja to strategie Portera.'],
['Czym teoria zależności od zasobów różni się od szkoły zasobowej?',['Skupia się na zasobach, które organizacja bierze z otoczenia','Skupia się wyłącznie na zasobach finansowych','Powstała później i zastąpiła szkołę zasobową','Zakłada, że zasoby nie wpływają na organizację'],'Teorię zależności rozwinęli Pfeffer i Salancik w latach 70. RBV patrzy na zasoby własne.'],
['Kto wprowadził do teorii zarządzania określenie „podejście zasobowe”?',['Birger Wernerfelt','Michael Porter','Peter Drucker','Igor Ansoff'],'W 1984 roku. Porter reprezentuje podejście oparte na pozycji rynkowej.']
]},
{id:'projekt',nr:8,n:'Projekt a proces',o:'Definicja, trójkąt projektowy, rodzaje',
m:`<p><b>Projekt</b> to złożone przedsięwzięcie ograniczone w czasie i zasobach. Jego celem jest unikalny produkt, usługa lub rozwiązanie. <b>Proces</b> (działalność operacyjna) to ciągłe i powtarzalne wykonywanie tych samych zadań.</p>
<table><tr><th></th><th>Projekt</th><th>Proces</th></tr><tr><td>Czas</td><td>ma początek i koniec</td><td>trwa stale</td></tr><tr><td>Rezultat</td><td>unikalny</td><td>powtarzalny</td></tr><tr><td>Cel</td><td>osiągnąć wynik i zakończyć</td><td>utrzymać stabilność i wydajność</td></tr><tr><td>Zespół</td><td>powołany na czas projektu, z różnych działów</td><td>stały</td></tr><tr><td>Ryzyko</td><td>wysokie</td><td>niskie</td></tr><tr><td>Budżet</td><td>jednorazowy</td><td>cykliczny</td></tr></table>
<h3>Trójkąt projektowy</h3><p>Boki to czas, koszt i zakres. Z nich wynika jakość. Zmiana jednego wymusza zmianę pozostałych. Krótszy termin zwykle oznacza wyższy koszt albo mniejszy zakres.</p>
<h3>Rodzaje projektów</h3><ul><li><b>inwestycyjne</b>, na przykład budowa hali</li><li><b>organizacyjne</b>, na przykład zmiana struktury firmy</li><li><b>rozwojowe</b>, na przykład nowy lek</li><li><b>biznesowe (finansowe)</b>, na przykład pozyskanie finansowania</li></ul>
<p class="pul">Pułapka: ta sama firma robi jedno i drugie. Zaprojektowanie nowego modelu auta to projekt. Jego codzienna produkcja to proces.</p>`,
q:[
['Co odróżnia projekt od procesu?',['Ma określony koniec i unikalny rezultat','Jest powtarzany według stałego schematu','Prowadzi go zawsze stały zespół','Wiąże się z niższym ryzykiem'],'Powtarzalność, stały zespół i niskie ryzyko to cechy procesu.'],
['Które działanie jest projektem?',['Wdrożenie nowego systemu kadrowego','Comiesięczne naliczanie wypłat','Codzienna obsługa reklamacji','Bieżące dostawy do sklepów'],'Wdrożenie jest jednorazowe i kończy się konkretnym rezultatem.'],
['Które działanie jest procesem?',['Produkcja butelek na linii','Budowa nowej hali produkcyjnej','Organizacja jubileuszu firmy','Zaprojektowanie nowej butelki'],'Trwa stale i daje takie same wyroby.'],
['Klient chce skrócić termin, ale zachować pełny zakres. Co wynika z trójkąta projektowego?',['Zwykle wzrośnie koszt','Zwykle spadnie koszt','Koszt i jakość się nie zmienią','Zakres sam się powiększy'],'Trzy parametry są powiązane. Jeśli zakres zostaje, krótszy czas trzeba opłacić.'],
['Jakie parametry tworzą trójkąt projektowy?',['Czas, koszt i zakres','Ludzie, procesy i technologia','Cel, plan i kontrola','Klient, sponsor i zespół'],'Jakość wynika z tych trzech parametrów.'],
['Dlaczego projekt wiąże się z większą niepewnością niż proces?',['Robi się coś nowego lub w nowych warunkach','Projekt nigdy nie ma ustalonego budżetu','Projekt nie ma jasno określonego celu','Zespół projektowy pracuje bez kierownika'],'Procesy są przetestowane i ustandaryzowane.'],
['Zmiana struktury firmy z działowej na zespołową to projekt:',['organizacyjny','inwestycyjny','rozwojowy','finansowy'],'Dotyczy sposobu zorganizowania firmy.'],
['Jaki jest typowy zespół projektowy?',['Tymczasowy, często z różnych działów','Stały i przypisany do stanowisk pracy','Złożony wyłącznie z członków zarządu','Złożony tylko z osób spoza firmy'],'Po zakończeniu projektu zespół się rozwiązuje.']
]},
{id:'metodyki',nr:9,n:'Klasyczne metodyki projektowe',o:'Waterfall, PMBOK, PRINCE2',
m:`<p>Metodyka zarządzania projektami to uporządkowany zestaw zasad, etapów i narzędzi prowadzenia projektu. Dzielą się na klasyczne (Waterfall, PMBOK, PRINCE2) i zwinne (Agile). Obecnie najczęściej łączy się je w podejściu hybrydowym.</p>
<h3>Waterfall (kaskadowa)</h3><p>Etapy idą jeden po drugim: <b>inicjacja, planowanie, realizacja, monitorowanie, zakończenie</b>. Kolejna faza rusza po zatwierdzeniu poprzedniej. Monitorowanie biegnie równolegle do realizacji.</p>
<ul><li><b>Inicjacja:</b> sens biznesowy, cele, karta projektu, interesariusze</li><li><b>Planowanie:</b> WBS, harmonogram, kosztorys, ryzyka</li><li><b>Realizacja:</b> właściwa praca zespołu</li><li><b>Monitorowanie:</b> odchylenia od planu, wnioski o zmianę</li><li><b>Zakończenie:</b> odbiór, rozliczenie, wnioski na przyszłość (lessons learned)</li></ul>
<h3>PMBOK</h3><p>Zbiór dobrych praktyk instytutu PMI, skierowany do kierownika projektu. Wersja z wykładu ma 42 procesy w 5 grupach i 9 obszarów wiedzy. Najwięcej procesów jest w planowaniu.</p>
<h3>PRINCE2</h3><p>Projekty w sterowanym środowisku. Metodyka oparta na produktach. Składa się z pryncypiów, tematów i 7 procesów. Mówi, co i dlaczego zrobić, ale nie mówi jak. Jednym z pryncypiów jest ciągła zasadność biznesowa.</p>
<h3>Zalety i wady podejścia klasycznego</h3><p>Daje jasny plan, budżet, dokumentację i odpowiedzialność. Jest mało elastyczne, a klient widzi efekt późno. Pasuje do projektów o stałych wymaganiach, na przykład budowlanych.</p>
<p class="pul">Pułapka: PMBOK to zbiór praktyk, z których dobiera się metodykę. PRINCE2 to gotowa metodyka.</p>`,
q:[
['Co jest charakterystyczne dla metodyki Waterfall?',['Etapy wykonuje się po kolei, po zatwierdzeniu poprzedniego','Praca toczy się w krótkich, powtarzalnych sprintach','Wymagania zmienia się swobodnie w trakcie prac','Zespół pracuje bez dokumentacji'],'Sprinty i zmienne wymagania to podejście zwinne.'],
['Jaka jest kolejność faz w Waterfall?',['Inicjacja, planowanie, realizacja, monitorowanie, zakończenie','Planowanie, inicjacja, monitorowanie, realizacja, zakończenie','Inicjacja, realizacja, planowanie, zakończenie, monitorowanie','Planowanie, realizacja, inicjacja, monitorowanie, zakończenie'],'Najpierw ustala się sens projektu, potem plan. Monitorowanie biegnie równolegle do realizacji.'],
['Dla którego projektu najlepiej pasuje podejście klasyczne?',['Budowy mostu według zatwierdzonego projektu','Aplikacji, której funkcje mają się wyłonić z testów','Startupu szukającego pomysłu na produkt','Kampanii zmienianej co tydzień'],'Wymagania są znane i stałe, a zmiany w trakcie bardzo kosztowne.'],
['Czym jest PMBOK?',['Zbiorem dobrych praktyk dla kierownika projektu','Zwinną metodyką opartą na sprintach','Programem do tworzenia harmonogramów','Umową między klientem a wykonawcą'],'Opublikował go Project Management Institute.'],
['Co wyróżnia PRINCE2?',['Ciągła zasadność biznesowa projektu','Brak podziału na role i etapy','Codzienne 15-minutowe spotkania zespołu','Rezygnacja z planowania na rzecz eksperymentów'],'Codzienne spotkania to Daily Scrum.'],
['Na które pytanie PRINCE2 nie odpowiada?',['Jak wykonać pracę','Co zrobić w projekcie','Dlaczego coś zrobić','Kto za co odpowiada'],'Metodyka opisuje, co i dlaczego, a sposób wykonania zostawia zespołowi.'],
['Co jest wadą klasycznych metodyk?',['Mała elastyczność przy zmianie wymagań','Brak harmonogramu i budżetu','Niejasny podział odpowiedzialności','Zbyt częste pokazywanie efektów klientowi'],'Harmonogram, budżet i odpowiedzialność to ich mocne strony.'],
['Kiedy w Waterfall powstaje karta projektu?',['W inicjacji','W planowaniu','W realizacji','W zakończeniu'],'To dokument założycielski, razem z analizą wykonalności i listą interesariuszy.'],
['Firma planuje budżet i etapy klasycznie, a oprogramowanie tworzy w sprintach. To podejście:',['hybrydowe','kaskadowe','systemowe','planistyczne'],'Łączy elementy klasyczne i zwinne. Dziś spotyka się je najczęściej.']
]},
{id:'sprint',nr:10,n:'Agile, Scrum i sprint',o:'Manifest, role, wydarzenia, backlog',
m:`<p><b>Sprint</b> to krótki, powtarzalny cykl pracy, który kończy się działającą częścią produktu. Zwykle trwa od 2 do 4 tygodni. W innym miejscu wykładu pada zakres od 1 do 4 tygodni. Sprint jest podstawą Scruma i podejścia zwinnego.</p>
<h3>Manifest Agile (2001)</h3><p>Napisało go 17 ekspertów z IT. Cztery wartości:</p>
<ul><li>ludzie i interakcje ponad procesy i narzędzia</li><li>działające oprogramowanie ponad szczegółową dokumentację</li><li>współpraca z klientem ponad negocjacje umów</li><li>reagowanie na zmiany ponad realizację planu</li></ul>
<h3>Role w Scrumie</h3><ul><li><b>Product Owner:</b> zarządza listą zadań i priorytetami</li><li><b>Scrum Master:</b> pilnuje zasad Scruma i pomaga zespołowi</li><li><b>Zespół deweloperski:</b> wykonuje pracę</li></ul>
<h3>Wydarzenia</h3><ul><li><b>Planowanie sprintu:</b> co zrobimy w tym cyklu</li><li><b>Daily Scrum:</b> codziennie, 15 minut, synchronizacja i przeszkody</li><li><b>Przegląd sprintu:</b> pokazanie efektu i zebranie opinii</li><li><b>Retrospektywa:</b> jak poprawić sposób pracy</li></ul>
<h3>Backlog i tablica</h3><p>Backlog to uporządkowana lista zadań. Jest backlog produktu i backlog sprintu. Tablica Kanban ma kolumny To Do, Doing, Done i ogranicza liczbę prac w toku. Scrumban łączy Scrum z Kanbanem.</p>
<h3>Zalety i wady</h3><p>Zalety: elastyczność, szybki efekt, stały udział klienta, start bez pełnego planu. Wady: dużo spotkań, ryzyko wzrostu kosztów, słabsze zarządzanie ryzykiem, produkt może odbiec od pierwotnych założeń.</p>
<p class="pul">Pułapka: przegląd dotyczy produktu, a retrospektywa sposobu pracy zespołu.</p>`,
q:[
['Czym jest sprint?',['Krótkim cyklem pracy z gotowym efektem','Codziennym 15-minutowym spotkaniem zespołu','Końcowym etapem projektu przed odbiorem','Listą zadań uporządkowaną według ważności'],'Spotkanie to Daily Scrum, a lista zadań to backlog.'],
['Kto w Scrumie ustala priorytety na liście zadań?',['Product Owner','Scrum Master','Zespół deweloperski','Sponsor projektu'],'Scrum Master pilnuje zasad, a zespół wykonuje pracę.'],
['Zespół spotyka się po sprincie i zastanawia się, jak lepiej współpracować. To:',['retrospektywa','przegląd sprintu','Daily Scrum','planowanie sprintu'],'Przegląd dotyczy produktu, retrospektywa sposobu pracy.'],
['Zespół pokazuje klientowi gotową funkcję i zbiera uwagi. Które to wydarzenie?',['Przegląd sprintu','Retrospektywa','Planowanie sprintu','Daily Scrum'],'Na przeglądzie prezentuje się efekt i zbiera opinie.'],
['Która wartość pochodzi z Manifestu Agile?',['Reagowanie na zmiany ponad realizację planu','Dokumentacja ponad działające oprogramowanie','Negocjacje umów ponad współpracę z klientem','Procesy i narzędzia ponad ludzi'],'Pozostałe odpowiedzi to wartości z odwróconą kolejnością.'],
['Czym jest backlog produktu?',['Uporządkowaną listą zadań do wykonania','Raportem z błędów po zakończeniu projektu','Umową określającą cenę produktu','Wykresem pokazującym czas trwania zadań'],'Lista jest stale aktualizowana. Zadania na jeden cykl trafiają do backlogu sprintu.'],
['Po co na tablicy Kanban ustala się limit WIP?',['Do ograniczenia zadań w toku','Do określenia długości sprintu','Do wyliczenia budżetu projektu','Do podziału zespołu na role'],'Dzięki limitowi zespół kończy zadania, zanim zacznie następne.'],
['Co jest wadą podejścia zwinnego?',['Końcowy produkt może odbiec od pierwotnych założeń','Klient widzi efekt dopiero na końcu','Nie można zmienić wymagań w trakcie','Prace ruszają dopiero po pełnym zaplanowaniu'],'Pozostałe odpowiedzi opisują podejście klasyczne.'],
['Ile zazwyczaj trwa Daily Scrum?',['15 minut','60 minut','Pół dnia','Od 2 do 4 tygodni'],'Od 2 do 4 tygodni trwa zwykle cały sprint.'],
['Za co odpowiada Scrum Master?',['Za przestrzeganie zasad Scruma i wsparcie zespołu','Za ustalanie priorytetów w backlogu','Za samodzielne napisanie oprogramowania','Za finansowanie projektu'],'Priorytety ustala Product Owner.']
]},
{id:'pdca',nr:14,n:'PDCA, koło Deminga',o:'Cztery kroki ciągłego doskonalenia',
m:`<p>PDCA, czyli cykl lub koło Deminga, to powtarzany w kółko schemat ciągłego doskonalenia.</p>
<ul><li><b>P</b>lan (planuj): ustal cel, problem i sposób działania</li><li><b>D</b>o (wykonaj): wprowadź rozwiązanie, najlepiej na małą skalę</li><li><b>C</b>heck (sprawdź): zmierz efekt i porównaj z celem</li><li><b>A</b>ct (działaj, popraw): wprowadź korekty albo uznaj rozwiązanie za standard</li></ul>
<p>Po ostatnim kroku cykl zaczyna się od nowa.</p>
<h3>Przykład</h3><p>Kawiarnia ma długie kolejki. Planuje drugą kasę w godzinach szczytu i cel 3 minut czekania. Testuje to przez tydzień. Mierzy czas i wychodzi 4 minuty. Zmienia układ stanowiska i powtarza cykl.</p>
<h3>Zastosowania</h3><ul><li>wprowadzanie zmian organizacyjnych</li><li>opracowywanie i wdrażanie innowacji</li><li>optymalizacja istniejących procesów</li></ul>
<h3>Kim był Deming</h3><p>William Edwards Deming (1900–1993), amerykański statystyk. Uczył japońskich inżynierów statystycznej kontroli jakości i miał duży wpływ na odbudowę japońskiej gospodarki po wojnie. Cykl wywodzi się z prac Waltera Shewharta, dlatego bywa nazywany cyklem Shewharta i Deminga.</p>
<p class="pul">Pułapka: pomiar efektu to Check. Korekta na podstawie pomiaru to Act.</p>`,
q:[
['Jaka jest kolejność kroków w cyklu PDCA?',['Planuj, wykonaj, sprawdź, popraw','Planuj, sprawdź, wykonaj, popraw','Wykonaj, planuj, popraw, sprawdź','Sprawdź, planuj, popraw, wykonaj'],'Plan, Do, Check, Act.'],
['Firma porównuje liczbę reklamacji po zmianie z założonym celem. Który to krok PDCA?',['Check','Act','Do','Plan'],'Pomiar i porównanie z celem to sprawdzanie.'],
['Test wypadł dobrze i firma wprowadza nowe rozwiązanie jako stałą procedurę. Który to krok?',['Act','Do','Check','Plan'],'Po sprawdzeniu firma działa na podstawie wyniku: poprawia albo standaryzuje.'],
['Restauracja przez tydzień testuje nowy sposób przyjmowania zamówień w jednym lokalu. Który to krok?',['Do','Plan','Check','Act'],'To wykonanie na małą skalę, przed oceną efektu.'],
['Co się dzieje po zakończeniu kroku Act?',['Cykl zaczyna się od nowa','Projekt zostaje zamknięty','Kontrolę przejmuje firma zewnętrzna','Wraca się tylko do kroku Do'],'PDCA to doskonalenie ciągłe, dlatego rysuje się je jako koło.'],
['Do czego stosuje się PDCA?',['Do ulepszania procesów i zmian','Do podziału rynku na segmenty','Do oceny potencjału pracowników','Do ustalania ceny produktu'],'Obszary z wykładu to zmiany organizacyjne, innowacje i optymalizacja procesów.'],
['W którym kraju Deming przyczynił się do odbudowy gospodarki po II wojnie światowej?',['W Japonii','W Niemczech','W Wielkiej Brytanii','We Francji'],'Uczył tam statystycznej kontroli jakości.'],
['Zespół ustala, że chce skrócić czas dostawy z 5 do 3 dni, i opisuje sposób działania. Który to krok PDCA?',['Plan','Do','Check','Act'],'Cel i sposób działania ustala się przed wykonaniem.']
]},
{id:'uczaca',nr:25,n:'Organizacja ucząca się',o:'Senge, Pedler, Watkins i Marsick',
m:`<p>Organizacja ucząca się stale rozwija wiedzę ludzi, dzieli się nią i zmienia dzięki niej sposób działania. Pojęcie rozpowszechniło się w latach 90. XX wieku.</p>
<h3>Wspólne cechy</h3><ul><li>uczą się jednostki, zespoły i cała organizacja</li><li>wiedza jest tworzona i dostępna dla innych</li><li>kultura wspiera uczenie się i eksperymenty</li><li>decyzje są zdecentralizowane</li><li>uczenie się jest nagradzane</li></ul>
<h3>Peter Senge: pięć dyscyplin</h3><ul><li><b>mistrzostwo osobiste:</b> rozwijanie własnych kompetencji</li><li><b>modele myślowe:</b> zakorzenione założenia, które warto podważać</li><li><b>wspólna wizja:</b> obraz przyszłości podzielany przez ludzi</li><li><b>zespołowe uczenie się:</b> uczy się zespół, nie tylko osoby</li><li><b>myślenie systemowe:</b> widzenie całości i powiązań. To „piąta dyscyplina”, która spina pozostałe</li></ul>
<h3>Watkins i Marsick (1993): model DLOQ</h3><p>Kwestionariusz do diagnozy organizacji. Siedem wymiarów: ciągłe uczenie się, dialog i krytyczne myślenie, uczenie się zespołowe, systemy gromadzenia i dzielenia się wiedzą, wspólna wizja, związek z otoczeniem, strategiczne przywództwo.</p>
<h3>Pedler, Burgoyne i Boydell</h3><p>Organizacja ma szybko rozwiązywać problemy i uczyć się na nich. Model wyrósł z doradztwa i ma własne narzędzie diagnostyczne.</p>
<h3>Pętle uczenia się (Argyris i Schön)</h3><p><b>Pojedyncza:</b> poprawiasz błąd, zasady zostają. <b>Podwójna:</b> szukasz przyczyny i zmieniasz sam sposób działania.</p>
<p class="pul">Pułapka: same szkolenia nie wystarczą. Organizacja uczy się dopiero wtedy, gdy wiedza zmienia sposób pracy.</p>
<p class="opis">Luka: w slajdach, które mam, nie ma listy wymiarów modelu Pedlera. Uzupełnij ją z Blackboarda.</p>`,
q:[
['Która dyscyplina Sengego jest nazywana „piątą” i spina pozostałe?',['Myślenie systemowe','Mistrzostwo osobiste','Wspólna wizja','Modele myślowe'],'Pozwala widzieć całość i powiązania między elementami.'],
['Menedżer zakłada, że pracownicy są z natury leniwi, i nigdy tego nie sprawdza. Której dyscypliny Sengego to dotyczy?',['Modeli myślowych','Wspólnej wizji','Mistrzostwa osobistego','Zespołowego uczenia się'],'Modele myślowe to głęboko zakorzenione założenia, które wpływają na działanie.'],
['Co jest uczeniem się w podwójnej pętli?',['Zmiana zasad po znalezieniu przyczyny','Naprawa błędu bez zmiany zasad działania','Powtórzenie szkolenia dla całego zespołu','Kopiowanie rozwiązań od konkurencji'],'Naprawa bez zmiany zasad to pojedyncza pętla.'],
['Kto stworzył kwestionariusz DLOQ?',['Watkins i Marsick','Pedler, Burgoyne i Boydell','Argyris i Schön','Hamel i Prahalad'],'Nazwa pochodzi od Dimensions of the Learning Organization Questionnaire.'],
['Firma płaci za szkolenia, ale nikt nie zmienia po nich sposobu pracy. Dlaczego trudno nazwać ją uczącą się?',['Wiedza nie wpływa na działanie organizacji','Szkolenia prowadzą osoby z zewnątrz','Firma nie ma działu badań','Uczyć się może tylko jednostka'],'Uczenie się organizacji widać w zmienionym działaniu.'],
['Które zachowanie szefa najbardziej blokuje uczenie się?',['Karanie za przyznanie się do błędu','Omawianie projektu po zakończeniu','Dzielenie się wnioskami między działami','Zachęcanie do małych eksperymentów'],'Gdy ludzie ukrywają błędy, organizacja nie ma się na czym uczyć.'],
['Który zestaw zawiera wyłącznie dyscypliny Sengego?',['Wspólna wizja, modele myślowe, uczenie się zespołu','Reputacja, architektura relacji, innowacyjność firmy','Planowanie, wykonanie, sprawdzenie, poprawa','Finanse, klienci, procesy wewnętrzne, rozwój'],'Reputacja i architektura to model Kaya, planowanie i sprawdzenie to PDCA, a finanse i klienci to BSC.'],
['Jaka jest typowa cecha organizacji uczącej się?',['Zdecentralizowane podejmowanie decyzji','Ścisła kontrola przepływu informacji','Unikanie eksperymentów','Wiedza dostępna tylko dla kierowników'],'Do tego dochodzą kultura wspierająca uczenie się i swobodny przepływ wiedzy.'],
['Na co kładą nacisk Pedler, Burgoyne i Boydell?',['Na uczenie się na napotkanych problemach','Na obniżanie kosztów dzięki dużej skali','Na podział pracy i ścisłą hierarchię','Na ochronę patentową wiedzy firmy'],'Ich model wyrósł z doświadczeń doradczych.']
]},
{id:'klasyka',nr:0,n:'Klasyka i ludzie',o:'Taylor, Mayo, McGregor, Maslow. Dodatek z wykładu 1',
m:`<p>Tego tematu nie ma na głównej liście 25 zagadnień. Pierwszy wykład wymienia jednak jako zagadnienia do egzaminu teorię McGregora, chronometraż i piramidę Maslowa.</p>
<h3>Trzy okresy</h3><table><tr><th></th><th>Człowiek</th><th>Otoczenie</th></tr><tr><td><b>Klasyczne</b> (1900–1930)</td><td>homo economicus, motywują go pieniądze</td><td>system zamknięty</td></tr><tr><td><b>Neoklasyczne</b> (1930–1950)</td><td>istota społeczna, liczą się relacje</td><td>zamknięty lub częściowo otwarty</td></tr><tr><td><b>Współczesne</b> (od lat 50.)</td><td>najważniejszy, autonomiczny zasób</td><td>system otwarty</td></tr></table>
<h3>Nazwiska</h3><ul><li><b>Taylor:</b> naukowe zarządzanie, jedna najlepsza metoda pracy</li><li><b>Gilbrethowie:</b> badanie ruchów roboczych</li><li><b>Emerson:</b> 12 zasad efektywności</li><li><b>Fayol:</b> 14 zasad i 5 funkcji: przewidywanie, organizowanie, rozkazywanie, koordynowanie, kontrolowanie</li><li><b>Weber:</b> idealny model biurokracji i trzy typy władzy: charyzmatyczna, tradycyjna, racjonalna (legalna)</li><li><b>Mayo:</b> badania w Hawthorne (1924–1933)</li></ul>
<h3>Chronometraż</h3><p>Pomiar czasu poszczególnych czynności roboczych. Służył do ustalania norm i usuwania zbędnych ruchów.</p>
<h3>Efekt Hawthorne</h3><p>Ludzie zmieniają zachowanie, bo wiedzą, że są obserwowani lub wyróżnieni.</p>
<h3>McGregor (1960)</h3><ul><li><b>Teoria X:</b> ludzie nie lubią pracy, trzeba ich kontrolować. Przykład: monitoring każdej minuty pracy.</li><li><b>Teoria Y:</b> praca jest naturalna, ludzie chcą odpowiedzialności. Przykład: zespół sam planuje swoje zadania.</li></ul>
<h3>Maslow, od dołu</h3><p>Potrzeby fizjologiczne, bezpieczeństwo, przynależność, szacunek, samorealizacja.</p>
<p class="pul">Pułapka: teoria X i Y opisuje przekonania menedżerów o pracownikach. Nie dzieli pracowników na dwa typy.</p>`,
q:[
['Menedżer pozwala zespołowi samodzielnie planować pracę, bo ufa jego zaangażowaniu. Czym się kieruje?',['Teorią Y','Teorią X','Zasadą hierarchii Fayola','Modelem biurokracji Webera'],'Teoria Y zakłada, że ludzie sami chcą odpowiedzialności.'],
['Co zakłada teoria X?',['Ludzie unikają pracy i trzeba ich kontrolować','Ludzie sami szukają odpowiedzialności','Praca jest tak naturalna jak odpoczynek','Cele pracownika i firmy są zawsze zgodne'],'Samodzielność i naturalność pracy to teoria Y.'],
['Do czego służył chronometraż?',['Do pomiaru czasu czynności roboczych','Do badania relacji w zespole roboczym','Do planowania strategii na kilka lat','Do oceny satysfakcji klientów firmy'],'Narzędzie wiąże się z naukowym zarządzaniem.'],
['Pracownicy zwiększyli wydajność, bo wiedzieli, że są obserwowani. To:',['efekt Hawthorne','efekt synergii','efekt uczenia się','efekt skali'],'Nazwa pochodzi od badań w zakładach Western Electric w Hawthorne.'],
['Która potrzeba leży na szczycie piramidy Maslowa?',['Samorealizacja','Szacunek','Przynależność','Bezpieczeństwo'],'Od dołu: fizjologiczne, bezpieczeństwo, przynależność, szacunek, samorealizacja.'],
['Pracownik ma stabilną umowę i dobrą pensję, ale czuje się w zespole samotny. Której potrzeby mu brakuje?',['Przynależności','Bezpieczeństwa','Fizjologicznej','Samorealizacji'],'Niższe potrzeby są zaspokojone, więc ujawnia się potrzeba przynależności.'],
['Jaki rodzaj władzy jest podstawą biurokracji Webera?',['Racjonalna (legalna)','Charyzmatyczna','Tradycyjna','Nieformalna'],'Opiera się na bezosobowych przepisach.'],
['Jak człowieka widziały teorie klasyczne?',['Jako istotę racjonalną, motywowaną pieniędzmi','Jako istotę społeczną, która szuka akceptacji','Jako autonomiczny i twórczy zasób','Jako osobę kierowaną przez nieświadome lęki'],'To homo economicus. Istota społeczna pojawia się w teoriach neoklasycznych.']
]}
],
// Zagadnienia z listy, do których nie ma jeszcze slajdów
BRAKI:[[11,'Mapa empatii'],[12,'Pełzanie zakresu'],[13,'Ewolucja zarządzania jakością'],[15,'Diagram Ishikawy'],[16,'Zasada Pareto'],[17,'Six Sigma'],[18,'Organizacja turkusowa'],[19,'Zarządzanie talentami'],[20,'Holakracja'],[21,'Design thinking'],[22,'Gamifikacja'],[23,'Business Model Canvas'],[24,'Lean Startup']]
};
if(typeof module!=='undefined')module.exports=window.WSP;
