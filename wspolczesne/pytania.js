// Temat: {id, nr (numer zagadnienia z listy), n (nazwa), o (opis), z (źródło, gdy temat nie jest ze slajdów), m (materiał, HTML), q (pytania)}
// Pytanie: [treść, [poprawna, zła, zła, zła], wyjaśnienie]. Aplikacja sama miesza odpowiedzi.
window.WSP={TEMATY:[
{id:'paradygmat',nr:1,n:'Paradygmaty',o:'Burrell i Morgan, cztery sposoby badania organizacji',
m:`<p>Paradygmat to zestaw podstawowych założeń o tym, jaka jest rzeczywistość i jak ją badać. Pojęcie spopularyzował Thomas Kuhn. Gibson Burrell i Gareth Morgan (1979) wyróżnili cztery paradygmaty w teorii organizacji.</p>
<h3>Dwa pytania, z których powstaje podział</h3>
<ul><li><b>Jaka jest rzeczywistość?</b> Obiektywizm: istnieje niezależnie od ludzi i można ją zmierzyć. Subiektywizm: tworzą ją ludzie przez swoje działania i interpretacje.</li><li><b>Jakie są relacje społeczne?</b> Regulacja: współpraca, stabilność, stopniowe ulepszanie. Radykalna zmiana: konflikt, nierówności, potrzeba przebudowy.</li></ul>
<table><tr><th></th><th>Obiektywizm</th><th>Subiektywizm</th></tr><tr><td>Regulacja</td><td><b>Funkcjonalizm</b></td><td><b>Interpretatywizm</b></td></tr><tr><td>Radykalna zmiana</td><td><b>Radykalny strukturalizm</b></td><td><b>Radykalny humanizm</b></td></tr></table>
<h3>Co robi badacz</h3>
<ul><li><b>Funkcjonalizm:</b> szuka prawidłowości, mierzy, daje zalecenia. Przykład: ankieta na 500 osobach o wpływie premii na wydajność.</li><li><b>Interpretatywizm:</b> opisuje, jak ludzie nadają sens organizacji. Przykład: wywiady i obserwacja kultury w startupie.</li><li><b>Radykalny strukturalizm:</b> pokazuje niesprawiedliwe struktury i nierówności. Przykład: systemowo gorsza pozycja kobiet na rynku pracy.</li><li><b>Radykalny humanizm:</b> bada, co ogranicza świadomość i wolność jednostki. Przykład: pracownicy, którzy uznali ciągłe nadgodziny za swój własny wybór.</li></ul>
<h3>Metody badań</h3>
<ul><li><b>Funkcjonalizm:</b> metody ilościowe, ankiety, eksperymenty, modele matematyczne. Badacz jest neutralny.</li><li><b>Interpretatywizm:</b> metody jakościowe, wywiady pogłębione, obserwacja uczestnicząca, analiza symboli i języka. Badacz nie ocenia i nie zmienia tego świata.</li><li><b>Radykalny strukturalizm:</b> metody krytyczne, analizy strukturalne i historyczne, ilościowe i jakościowe. Tu należy krytyczne zarządzanie (Critical Management Studies).</li><li><b>Radykalny humanizm:</b> metody jakościowe, krytyka kultury i języka. Cel to emancypacja jednostki. Łączy się z metaforą psychicznego więzienia.</li></ul>
<p class="pul">Pułapka: oba radykalne nurty chcą zmiany. Strukturalizm patrzy na obiektywne struktury, humanizm na świadomość jednostki. W teorii organizacji dominuje funkcjonalizm.</p><p class="pul">Druga pułapka: u Kuhna nowy paradygmat zastępuje stary. U Burrella i Morgana cztery paradygmaty istnieją obok siebie.</p>`,
q:[
['Jakie metody pasują do paradygmatu interpretatywnego?',['Wywiady pogłębione i obserwacja uczestnicząca','Eksperymenty i modele matematyczne','Ankiety na dużych próbach losowych','Analizy historyczne struktur wyzysku'],'Interpretatywizm chce zrozumieć, jak ludzie nadają sens organizacji, więc sięga po metody jakościowe.'],
['Do którego paradygmatu należy krytyczne zarządzanie, które bada wyzysk i nierówną władzę w korporacjach?',['Radykalnego strukturalizmu','Funkcjonalistycznego','Interpretatywnego','Radykalnego humanizmu'],'Nierówności i konflikt władzy traktuje się tu jako twardą, obiektywną rzeczywistość, którą trzeba zmienić.'],
['Badacz opisuje, jak pracownicy nadają sens swojej pracy, ale nie ocenia firmy i nie chce jej zmieniać. Który to paradygmat?',['Interpretatywny','Funkcjonalistyczny','Radykalnego humanizmu','Radykalnego strukturalizmu'],'Subiektywizm łączy się tu z regulacją. Radykalny humanizm też patrzy na znaczenia, ale dąży do wyzwolenia jednostki.'],
['Czym jest paradygmat?',['Zestawem założeń o rzeczywistości i jej badaniu','Techniką zbierania danych w badaniach ilościowych','Zbiorem procedur, według których działa organizacja','Hipotezą, która została potwierdzona w wielu badaniach'],'Paradygmat stoi wyżej niż metoda czy hipoteza. Określa, co w ogóle uznajemy za rzeczywistość i jak można ją poznać.'],
['Badacz rozsyła ankietę do 800 pracowników i statystycznie sprawdza, czy praca zdalna zwiększa wydajność. W którym paradygmacie działa?',['Funkcjonalistycznym','Interpretatywnym','Radykalnego humanizmu','Radykalnego strukturalizmu'],'Pomiar, duża próba i szukanie prawidłowości wskazują na funkcjonalizm (obiektywizm i regulacja).'],
['Badaczka przez pół roku pracuje w firmie i opisuje, jakie znaczenie pracownicy nadają codziennym rytuałom. To przykład paradygmatu:',['interpretatywnego','funkcjonalistycznego','radykalnego strukturalizmu','radykalnego humanizmu'],'Znaczenia nadawane przez ludzi i obserwacja od środka to interpretatywizm (subiektywizm i regulacja).'],
['Badanie pokazuje, że struktura awansów trwale dyskryminuje kobiety, i wzywa do jej przebudowy. Który to paradygmat?',['Radykalny strukturalizm','Radykalny humanizm','Funkcjonalizm','Interpretatywizm'],'Obiektywnie istniejąca struktura i potrzeba głębokiej zmiany to radykalny strukturalizm.'],
['Co łączy radykalny humanizm z interpretatywizmem?',['Subiektywne spojrzenie na rzeczywistość','Dążenie do zachowania stabilności','Przekonanie, że konflikt klasowy jest obiektywny','Opieranie się na pomiarach i statystyce'],'Oba nurty uznają, że rzeczywistość społeczną tworzą ludzie. Różni je stosunek do zmiany.'],
['Co łączy funkcjonalizm z radykalnym strukturalizmem?',['Przekonanie, że rzeczywistość organizacji istnieje obiektywnie','Przekonanie, że relacje społeczne opierają się na zgodzie','Skupienie na uczuciach i świadomości jednostki','Przekonanie, że ogólnych prawidłowości nie da się odkryć'],'Oba leżą po stronie obiektywizmu. Funkcjonalizm zakłada współpracę, radykalny strukturalizm konflikt.'],
['Subiektywizm połączony z regulacją daje paradygmat:',['interpretatywny','radykalnego humanizmu','funkcjonalistyczny','radykalnego strukturalizmu'],'Subiektywizm i radykalna zmiana dałyby radykalny humanizm.'],
['Badacz pokazuje, że pracownicy sami uwierzyli w ideologię ciągłej dostępności i przestali widzieć, że ich ogranicza. Do którego paradygmatu to pasuje?',['Radykalnego humanizmu','Radykalnego strukturalizmu','Interpretatywnego','Funkcjonalistycznego'],'W centrum jest świadomość jednostki i jej uwolnienie od ograniczeń, których sama nie dostrzega.'],
['Czym ujęcie Burrella i Morgana różni się od ujęcia Kuhna?',['Cztery paradygmaty istnieją obok siebie','Nowy paradygmat zawsze usuwa poprzedni','Paradygmat dotyczy tylko nauk ścisłych','Paradygmat oznacza jedną metodę badań'],'Kuhn opisywał kolejne rewolucje w naukach ścisłych i biologicznych. Burrell i Morgan pisali o naukach społecznych.'],
['Który paradygmat dominuje w teorii organizacji?',['Funkcjonalizm','Interpretatywizm','Radykalny humanizm','Radykalny strukturalizm'],'Teoria organizacji jest blisko praktyki zarządzania, więc przeważa podejście nastawione na pomiar i usprawnianie.']
]},
{id:'gantt',nr:2,n:'Wykres Gantta',o:'Elementy, zastosowanie, kamienie milowe',
m:`<p>Wykres Gantta pokazuje zadania na osi czasu. Zestawia prace wykonane z czasem, który na nie zaplanowano. Stworzył go Henry Gantt. Wykład podaje rok 1910, a podręcznik Klincewicza rok 1903 jako pierwszą prezentację techniki. Był asystentem Taylora, więc narzędzie należy do klasycznego nurtu naukowego zarządzania. Używa się go do dziś w zarządzaniu projektami.</p>
<h3>Elementy</h3>
<ul><li>lista zadań w wierszach i oś czasu w poziomie</li><li>paski, których długość oznacza czas trwania zadania</li><li>daty rozpoczęcia i zakończenia</li><li>zależności między zadaniami</li><li><b>kamienie milowe</b>, czyli ważne punkty kontrolne, na przykład „projekt zatwierdzony”</li><li>osoby przypisane do zadań</li></ul>
<h3>Zastosowanie</h3><p>Organizacja szkolenia, budowa domu, kampania reklamowa, wdrożenie systemu. Sprawdza się tam, gdzie zadania można z góry rozpisać. W metodyce Waterfall powstaje w fazie planowania jako harmonogram.</p>
<h3>Zalety i ograniczenia</h3><p>Jest czytelny, pokazuje opóźnienia i zadania równoległe. Przy bardzo wielu zadaniach traci czytelność, a przy częstych zmianach trzeba go stale poprawiać. Nie pokazuje sam z siebie jakości ani kosztów.</p><p>Według podręcznika istotą wykresu jest porównanie pracy wykonanej z zaplanowaną. Służy więc do planowania i do kontroli. Gantt stworzył też czasowo-premiowy system płac. Podobne harmonogramy opracował Polak Karol Adamiecki.</p>
<h3>Cztery rodzaje zależności</h3><table><tr><th>Skrót</th><th>Zasada</th><th>Przykład</th></tr><tr><td><b>FS</b> finish-to-start</td><td>B rusza, gdy A się skończy</td><td>malowanie po postawieniu ścian</td></tr><tr><td><b>SS</b> start-to-start</td><td>B rusza, gdy A ruszy</td><td>nadzór razem z budową</td></tr><tr><td><b>FF</b> finish-to-finish</td><td>B kończy się, gdy A się skończy</td><td>dokumentacja razem z testami</td></tr><tr><td><b>SF</b> start-to-finish</td><td>B kończy się, gdy A ruszy</td><td>stary system działa do startu nowego</td></tr></table><p>Najczęstsza jest FS, a najrzadsza SF. Pierwsza litera zawsze opisuje zadanie A. Ta tabela pochodzi z notatki studenckie z wcześniejszych roczników i ogólna wiedza.</p>
<p class="pul">Pułapka: kamień milowy to moment. Zadanie ma czas trwania, kamień milowy go nie ma.</p>`,
q:[
['Do czego służy wykres Gantta?',['Do planowania i śledzenia zadań na osi czasu','Do szukania przyczyn wad produktu','Do oceny strategii w czterech perspektywach','Do porównania produktów i rynków firmy'],'Przyczyny wad pokazuje diagram Ishikawy, cztery perspektywy ma BSC, a produkty i rynki macierz Ansoffa.'],
['Co oznacza długość paska na wykresie Gantta?',['Czas trwania zadania','Koszt wykonania zadania','Ważność zadania dla klienta','Liczbę osób w zespole'],'Oś pozioma to czas, więc długość paska mówi, ile zadanie trwa.'],
['Z którym nurtem związany był Henry Gantt?',['Z naukowym zarządzaniem','Ze szkołą stosunków międzyludzkich','Z podejściem systemowym','Ze szkołą zasobową'],'Gantt był asystentem Taylora.'],
['Który element harmonogramu budowy domu jest kamieniem milowym?',['Odbiór stanu surowego','Murowanie ścian przez trzy tygodnie','Ekipa hydraulików','Budżet na materiały'],'Kamień milowy to ważny punkt kontrolny w czasie. Murowanie jest zadaniem, bo trwa.'],
['Do czego wykres Gantta nadaje się najlepiej?',['Do wdrożenia, w którym znamy zadania, terminy i kolejność','Do zbadania, co klient myśli i czuje','Do ustalenia, które zasoby firmy są rzadkie','Do rozpoznania potrzeb pracowników'],'Gantt działa dobrze, gdy prace da się rozpisać z góry.'],
['Dwa paski na wykresie Gantta nachodzą na siebie w czasie. Co to znaczy?',['Zadania są wykonywane równolegle','Jedno z zadań jest opóźnione','Zadania mają ten sam budżet','Jedno zadanie zastąpiło drugie'],'Nakładanie się na osi czasu oznacza pracę w tym samym okresie.'],
['W której fazie projektu Waterfall zwykle powstaje wykres Gantta?',['W planowaniu','W inicjacji','W realizacji','W zamknięciu'],'W planowaniu tworzy się szczegółowy plan, strukturę prac (WBS), harmonogram i kosztorys.'],
['Malowanie może ruszyć dopiero po zakończeniu tynkowania. Jaka to zależność?',['Finish-to-start','Start-to-start','Finish-to-finish','Start-to-finish'],'Koniec pierwszego zadania pozwala zacząć drugie. To najczęstszy typ.'],
['Stary system wyłączamy dopiero wtedy, gdy wystartuje nowy. Jaka to zależność?',['Start-to-finish','Finish-to-start','Start-to-start','Finish-to-finish'],'Start nowego systemu pozwala zakończyć pracę starego. To najrzadszy typ.'],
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
<h3>Kiedy pasuje i jakie ma ograniczenia</h3>
<table><tr><th>Metafora</th><th>Kiedy pasuje</th><th>Ograniczenia</th></tr>
<tr><td><b>Maszyna</b></td><td>stabilne otoczenie, proste zadanie, wciąż te same produkty, liczy się precyzja</td><td>słaba reakcja na zmiany, dehumanizacja, z góry zakładana zgodność celów firmy i ludzi</td></tr>
<tr><td><b>Organizm</b></td><td>ważne są relacje z otoczeniem, zaspokajanie potrzeb firmy i dobór rozwiązań do sytuacji</td><td>otoczenie firmy trudniej zmierzyć niż przyrodnicze, z góry zakładany brak konfliktów między działami</td></tr>
<tr><td><b>Mózg</b></td><td>otoczenie burzliwe (VUCA, BANI), wiedza jako główny kapitał, zmienne oczekiwania klientów</td><td>wymaga płaskiej, zdecentralizowanej struktury, prawa do ryzyka i aktywnych pracowników</td></tr>
<tr><td><b>System polityczny</b></td><td>gdy trzeba zrozumieć interesy, konflikty i władzę</td><td>zachowań uczestników nie da się w pełni przewidzieć ani sterować nimi</td></tr></table>
<h3>Organizacja jako gra</h3>
<p>To dodatkowa metafora, spoza ósemki Morgana. Gracze (ludzie, zespoły, całe firmy) rywalizują o ograniczone zasoby według formalnych i nieformalnych reguł. Mogą tworzyć zmienne koalicje. Wynik jest nieprzewidywalny i dla każdego ma inną wartość.</p>
<h3>Po co metafory i czym grożą</h3>
<ul><li>Słowo pochodzi z greki i oznacza przeniesienie. Metafora skupia się na istocie i pomija szczegóły.</li><li>Pomaga zrozumieć, ocenić i projektować działanie organizacji.</li><li>Zagrożenia: jest uproszczeniem i może zamienić się w ideologię.</li></ul>
<p class="pul">Pułapka: metafora to sposób opisu, który łatwo zmienić. Paradygmat to głębokie założenie o naturze rzeczywistości.</p>`,
q:[
['W jakich warunkach metafora maszyny sprawdza się najlepiej?',['Przy stabilnym otoczeniu i prostych zadaniach','Przy szybkich zmianach oczekiwań klientów','Przy silnych konfliktach między grupami','Przy pracy opartej na wiedzy i pomysłach'],'Maszyna potrzebuje stabilności: te same produkty, powtarzalne czynności, nagradzana precyzja.'],
['Firma działa w otoczeniu VUCA, a jej głównym kapitałem jest wiedza ludzi. Która metafora pasuje najlepiej?',['Mózg','Maszyna','Narzędzie dominacji','Psychiczne więzienie'],'Metafora mózgu pasuje do burzliwego otoczenia. Firma przetwarza informacje, uczy się i samodzielnie się dostosowuje.'],
['Czego wymaga organizacja działająca jak mózg?',['Spłaszczenia struktury i prawa do ryzyka','Ścisłych procedur dla każdej czynności','Skupienia decyzji na najwyższym szczeblu','Łatwej wymiany pracowników na stanowiskach'],'Każdy uczestnik ma informować, decydować i wykonywać. To wymaga decentralizacji i aktywnych ludzi.'],
['Która metafora nie należy do ośmiu metafor Morgana?',['Gra','Kultura','Organizm','Przepływ i transformacja'],'Organizacja jako gra to osobna, dodatkowa metafora. Pozostałe trzy są w ósemce Morgana.'],
['W metaforze gry uczestnicy organizacji przede wszystkim:',['rywalizują o ograniczone zasoby według reguł','dostosowują się do potrzeb całego organizmu','ulegają ukrytym schematom myślowym','wykonują z góry opisane, stałe czynności'],'Gracze mają własne cele, działają w ramach reguł formalnych i nieformalnych i mogą tworzyć koalicje.'],
['Jakie zagrożenie niesie używanie metafor organizacji?',['Uproszczony obraz może stać się ideologią','Firma traci możliwość mierzenia wyników','Pracownicy przestają rozumieć strukturę','Badacz musi zrezygnować z innych teorii'],'Metafora pokazuje część prawdy. Kłopot zaczyna się wtedy, gdy uznamy ją za cały obraz.'],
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
<h3>Macierz Ansoffa (1957)</h3><table><tr><th></th><th>Obecny produkt</th><th>Nowy produkt</th></tr><tr><td><b>Obecny rynek</b></td><td>penetracja rynku (najmniejsze ryzyko)</td><td>rozwój produktu</td></tr><tr><td><b>Nowy rynek</b></td><td>rozwój rynku</td><td>dywersyfikacja (największe ryzyko)</td></tr></table><p>SMART opisał G.T. Doran w 1981 roku. W jego wersji A znaczyło Assignable, czyli przypisany do osoby. Na wykładzie A to Achievable, więc na teście trzymaj się tej wersji.</p><p class="pul">Pułapka: Drucker opisał, Sloan wdrożył, Smiddy nazwał.</p>`,
q:[
['Na czym polega zarządzanie przez cele?',['Na uzgodnieniu mierzalnych celów i ocenie wyników','Na dokładnym opisaniu każdego ruchu pracownika','Na podziale projektu na krótkie sprinty','Na porównywaniu firmy z liderem branży'],'Opis ruchów to naukowe zarządzanie, sprinty to Scrum, a porównanie z liderem to benchmarking.'],
['Kto jako pierwszy wdrożył zarządzanie przez cele w firmie?',['Alfred P. Sloan w General Motors','Harold Smiddy w General Electric','Peter Drucker w IBM','Robert Kaplan w Fordzie'],'Smiddy pierwszy użył nazwy, a Drucker opisał koncepcję.'],
['Który cel spełnia zasady SMART?',['Zwiększyć sprzedaż online o 10% do 30 czerwca','Być najlepszą firmą w branży','Znacznie poprawić obsługę klientów','Pracować wydajniej niż w zeszłym roku'],'Ma konkretny obszar, miarę i termin. Pozostałych nie da się jednoznacznie rozliczyć.'],
['Którego elementu SMART brakuje w celu „Zatrudnić pięciu nowych programistów”?',['Określenia w czasie','Mierzalności','Konkretności','Żadnego'],'Wiadomo kogo i ilu, ale nie wiadomo do kiedy.'],
['Co jest standardem, a nie celem?',['Codzienne noszenie kasku na terenie zakładu','Obniżenie liczby reklamacji o 20% do grudnia','Wejście na rynek czeski w tym roku','Skrócenie czasu dostawy do dwóch dni do maja'],'Standard to czynność wykonywana stale. Pozostałe odpowiedzi opisują wynik i termin.'],
['Na czym polega kaskadowanie celów?',['Na przełożeniu celów firmy na cele działów i pracowników','Na realizowaniu etapów projektu jeden po drugim','Na podnoszeniu celów co kwartał','Na wyborze celów przez głosowanie załogi'],'Etapy jeden po drugim to model kaskadowy (Waterfall). Nazwa podobna, sens inny.'],
['Czym Drucker chciał zastąpić zarządzanie przez przymus?',['Zarządzaniem przez samokontrolę','Zarządzaniem przez jakość','Zarządzaniem przez rywalizację','Zarządzaniem przez procedury'],'Pracownik zna cele i sam pilnuje, na ile je realizuje.'],
['Dlaczego MBO daje pracownikom swobodę?',['Znają oczekiwany wynik, a sposób wybierają sami','Nie są rozliczani z efektów swojej pracy','Dostają cele ogólne, bez miar i terminów','Ustalają cele niezależnie od celów całej firmy'],'Rozliczenie z wyników zostaje, cele są mierzalne i wynikają z celów firmy.'],
['Sieć odzieżowa otwiera sklepy w nowym kraju z tą samą kolekcją. Która to strategia Ansoffa?',['Rozwój rynku','Rozwój produktu','Penetracja rynku','Dywersyfikacja'],'Produkt jest ten sam, a rynek nowy. Dywersyfikacja wymaga nowego produktu i nowego rynku.'],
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
<p>W wersji <b>VRIO</b> ostatnia litera znaczy organized, czyli firma jest zorganizowana tak, żeby zasób wykorzystać. Zasób musi spełnić wszystkie cztery warunki. Przykłady: silna marka, unikalna technologia, know-how zespołu, kultura organizacyjna.</p>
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
<h3>Ryzyko a problem</h3><p><b>Ryzyko</b> może się zdarzyć: dostawa może się spóźnić. <b>Problem</b> już trwa: dostawa się spóźniła i trzeba działać. To rozróżnienie pochodzi z notatki studenckie z wcześniejszych roczników i ogólna wiedza.</p>
<p class="pul">Pułapka: ta sama firma robi jedno i drugie. Zaprojektowanie nowego modelu auta to projekt. Jego codzienna produkcja to proces.</p>`,
q:[
['Co odróżnia projekt od procesu?',['Ma określony koniec i unikalny rezultat','Jest powtarzany według stałego schematu','Prowadzi go zawsze stały zespół','Wiąże się z niższym ryzykiem'],'Powtarzalność, stały zespół i niskie ryzyko to cechy procesu.'],
['Które działanie jest projektem?',['Wdrożenie nowego systemu kadrowego','Comiesięczne naliczanie wypłat','Codzienna obsługa reklamacji','Bieżące dostawy do sklepów'],'Wdrożenie jest jednorazowe i kończy się konkretnym rezultatem.'],
['Które działanie jest procesem?',['Produkcja butelek na linii','Budowa nowej hali produkcyjnej','Organizacja jubileuszu firmy','Zaprojektowanie nowej butelki'],'Trwa stale i daje takie same wyroby.'],
['Klient chce skrócić termin, ale zachować pełny zakres. Co wynika z trójkąta projektowego?',['Zwykle wzrośnie koszt','Zwykle spadnie koszt','Koszt i jakość się nie zmienią','Zakres sam się powiększy'],'Trzy parametry są powiązane. Jeśli zakres zostaje, krótszy czas trzeba opłacić.'],
['Jakie parametry tworzą trójkąt projektowy?',['Czas, koszt i zakres','Ludzie, procesy i technologia','Cel, plan i kontrola','Klient, sponsor i zespół'],'Jakość wynika z tych trzech parametrów.'],
['Dlaczego projekt wiąże się z większą niepewnością niż proces?',['Robi się coś nowego lub w nowych warunkach','Projekt nigdy nie ma ustalonego budżetu','Projekt nie ma jasno określonego celu','Zespół projektowy pracuje bez kierownika'],'Procesy są przetestowane i ustandaryzowane.'],
['Zmiana struktury firmy z działowej na zespołową to projekt:',['organizacyjny','inwestycyjny','rozwojowy','finansowy'],'Dotyczy sposobu zorganizowania firmy.'],
['Zespół zapisuje, że programista może zachorować przed premierą. Co to jest?',['Ryzyko','Problem','Kamień milowy','Zakres'],'To jeszcze się nie stało. Gdyby zachorował, byłby to problem.'],
['Jaki jest typowy zespół projektowy?',['Tymczasowy, często z różnych działów','Stały i przypisany do stanowisk pracy','Złożony wyłącznie z członków zarządu','Złożony tylko z osób spoza firmy'],'Po zakończeniu projektu zespół się rozwiązuje.']
]},
{id:'metodyki',nr:9,n:'Klasyczne metodyki projektowe',o:'Waterfall, PMBOK, PRINCE2',
m:`<p>Metodyka zarządzania projektami to uporządkowany zestaw zasad, etapów i narzędzi prowadzenia projektu. Dzielą się na klasyczne (Waterfall, PMBOK, PRINCE2) i zwinne (Agile). Obecnie najczęściej łączy się je w podejściu hybrydowym.</p>
<h3>Waterfall (kaskadowa)</h3><p>Etapy idą jeden po drugim: <b>inicjacja, planowanie, realizacja, monitorowanie, zakończenie</b>. Kolejna faza rusza po zatwierdzeniu poprzedniej. Monitorowanie biegnie równolegle do realizacji.</p>
<ul><li><b>Inicjacja:</b> sens biznesowy, cele, karta projektu, interesariusze</li><li><b>Planowanie:</b> WBS, harmonogram, kosztorys, ryzyka</li><li><b>Realizacja:</b> właściwa praca zespołu</li><li><b>Monitorowanie:</b> odchylenia od planu, wnioski o zmianę</li><li><b>Zakończenie:</b> odbiór, rozliczenie, wnioski na przyszłość (lessons learned)</li></ul>
<h3>PMBOK</h3><p>Zbiór dobrych praktyk instytutu PMI, skierowany do kierownika projektu. Wersja z wykładu ma 42 procesy w 5 grupach i 9 obszarów wiedzy. Najwięcej procesów jest w planowaniu.</p>
<h3>PRINCE2</h3><p>Projekty w sterowanym środowisku. Metodyka oparta na produktach. Składa się z pryncypiów, tematów i 7 procesów. Mówi, co i dlaczego zrobić, ale nie mówi jak. Jednym z pryncypiów jest ciągła zasadność biznesowa.</p>
<p><b>Siedem pryncypiów:</b> ciągła zasadność biznesowa, korzystanie z doświadczeń, zdefiniowane role, zarządzanie etapowe, zarządzanie z użyciem tolerancji, koncentracja na produktach, dostosowanie do projektu.</p><p><b>Tolerancja</b> to dopuszczalne odchylenie, na przykład budżet 100 tys. zł plus minus 10%. Kierownik działa sam, dopóki się w niej mieści. Lista pryncypiów i ten opis: notatki studenckie z wcześniejszych roczników i ogólna wiedza.</p>
<h3>Zalety i wady podejścia klasycznego</h3><p>Daje jasny plan, budżet, dokumentację i odpowiedzialność. Jest mało elastyczne, a klient widzi efekt późno. Pasuje do projektów o stałych wymaganiach, na przykład budowlanych.</p>
<p class="pul">Pułapka: PMBOK to zbiór praktyk, z których dobiera się metodykę. PRINCE2 to gotowa metodyka.</p>`,
q:[
['Co jest charakterystyczne dla metodyki Waterfall?',['Etapy wykonuje się po kolei, po zatwierdzeniu poprzedniego','Praca toczy się w krótkich, powtarzalnych sprintach','Wymagania zmienia się swobodnie w trakcie prac','Zespół pracuje bez dokumentacji'],'Sprinty i zmienne wymagania to podejście zwinne.'],
['Jaka jest kolejność faz w Waterfall?',['Inicjacja, planowanie, realizacja, monitorowanie, zakończenie','Planowanie, inicjacja, monitorowanie, realizacja, zakończenie','Inicjacja, realizacja, planowanie, zakończenie, monitorowanie','Planowanie, realizacja, inicjacja, monitorowanie, zakończenie'],'Najpierw ustala się sens projektu, potem plan. Monitorowanie biegnie równolegle do realizacji.'],
['Dla którego projektu najlepiej pasuje podejście klasyczne?',['Budowy mostu według zatwierdzonego projektu','Aplikacji, której funkcje mają się wyłonić z testów','Startupu szukającego pomysłu na produkt','Kampanii zmienianej co tydzień'],'Wymagania są znane i stałe, a zmiany w trakcie bardzo kosztowne.'],
['Czym jest PMBOK?',['Zbiorem dobrych praktyk dla kierownika projektu','Zwinną metodyką opartą na sprintach','Programem do tworzenia harmonogramów','Umową między klientem a wykonawcą'],'Opublikował go Project Management Institute.'],
['Co wyróżnia PRINCE2?',['Ciągła zasadność biznesowa projektu','Brak podziału na role i etapy','Codzienne 15-minutowe spotkania zespołu','Rezygnacja z planowania na rzecz eksperymentów'],'Codzienne spotkania to Daily Scrum.'],
['Na które pytanie PRINCE2 nie odpowiada?',['Jak wykonać pracę','Co zrobić w projekcie','Dlaczego coś zrobić','Kto za co odpowiada'],'Metodyka opisuje, co i dlaczego, a sposób wykonania zostawia zespołowi.'],
['Budżet może odchylić się o 10% bez zgody przełożonych. Które pryncypium PRINCE2 to opisuje?',['Zarządzanie z użyciem tolerancji','Ciągła zasadność biznesowa projektu','Korzystanie z doświadczeń','Koncentracja na produktach'],'Dopiero przekroczenie tolerancji wymaga decyzji wyżej.'],
['W połowie projektu okazuje się, że nie przyniesie on już korzyści. Co z tego wynika w PRINCE2?',['Projekt należy zamknąć','Trzeba wydłużyć harmonogram','Trzeba zmienić kierownika','Projekt trwa zgodnie z planem'],'Zasadność biznesowa musi istnieć przez cały czas trwania projektu.'],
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
<h3>PDCA a SDCA</h3><p>W kaizen PDCA służy do <b>ulepszania</b>, a SDCA (standaryzuj, wykonaj, sprawdź, działaj) do <b>utrzymania</b> osiągniętego standardu. Źródło: notatki studenckie z wcześniejszych roczników i ogólna wiedza.</p>
<h3>Kim był Deming</h3><p>William Edwards Deming (1900–1993), amerykański statystyk. Uczył japońskich inżynierów statystycznej kontroli jakości i miał duży wpływ na odbudowę japońskiej gospodarki po wojnie. Cykl wywodzi się z prac Waltera Shewharta, dlatego bywa nazywany cyklem Shewharta i Deminga.</p>
<p class="pul">Pułapka: pomiar efektu to Check. Korekta na podstawie pomiaru to Act.</p>`,
q:[
['Jaka jest kolejność kroków w cyklu PDCA?',['Planuj, wykonaj, sprawdź, popraw','Planuj, sprawdź, wykonaj, popraw','Wykonaj, planuj, popraw, sprawdź','Sprawdź, planuj, popraw, wykonaj'],'Plan, Do, Check, Act.'],
['Firma porównuje liczbę reklamacji po zmianie z założonym celem. Który to krok PDCA?',['Check','Act','Do','Plan'],'Pomiar i porównanie z celem to sprawdzanie.'],
['Test wypadł dobrze i firma wprowadza nowe rozwiązanie jako stałą procedurę. Który to krok?',['Act','Do','Check','Plan'],'Po sprawdzeniu firma działa na podstawie wyniku: poprawia albo standaryzuje.'],
['Restauracja przez tydzień testuje nowy sposób przyjmowania zamówień w jednym lokalu. Który to krok?',['Do','Plan','Check','Act'],'To wykonanie na małą skalę, przed oceną efektu.'],
['Firma poprawiła proces i chce tylko utrzymać nowy poziom. Który cykl do tego służy?',['SDCA','PDCA','DMAIC','SMART'],'S oznacza standaryzację. PDCA służy do kolejnych ulepszeń.'],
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
<h3>Wymiary modelu Pedlera, Burgoyne’a i Boydella</h3><p>Autorzy opisali 11 cech w pięciu grupach. Listy nie ma w slajdach ani w podręczniku, pochodzi z ogólnej wiedzy, więc nazwy na zajęciach mogły brzmieć inaczej.</p><ul><li><b>Strategia:</b> strategia jako proces uczenia się, udział pracowników w jej tworzeniu</li><li><b>Spojrzenie do wewnątrz:</b> otwarty dostęp do informacji, rachunkowość wspierająca uczenie się, wymiana między działami, elastyczne nagradzanie</li><li><b>Struktury:</b> takie, które ułatwiają zmiany i rozwój</li><li><b>Spojrzenie na zewnątrz:</b> pracownicy zbierają sygnały z otoczenia, uczenie się od innych firm</li><li><b>Możliwości uczenia się:</b> klimat uczenia się, samorozwój dla każdego</li></ul>`,
q:[
['Która dyscyplina Sengego jest nazywana „piątą” i spina pozostałe?',['Myślenie systemowe','Mistrzostwo osobiste','Wspólna wizja','Modele myślowe'],'Pozwala widzieć całość i powiązania między elementami.'],
['Menedżer zakłada, że pracownicy są z natury leniwi, i nigdy tego nie sprawdza. Której dyscypliny Sengego to dotyczy?',['Modeli myślowych','Wspólnej wizji','Mistrzostwa osobistego','Zespołowego uczenia się'],'Modele myślowe to głęboko zakorzenione założenia, które wpływają na działanie.'],
['Co jest uczeniem się w podwójnej pętli?',['Zmiana zasad po znalezieniu przyczyny','Naprawa błędu bez zmiany zasad działania','Powtórzenie szkolenia dla całego zespołu','Kopiowanie rozwiązań od konkurencji'],'Naprawa bez zmiany zasad to pojedyncza pętla.'],
['Kto stworzył kwestionariusz DLOQ?',['Watkins i Marsick','Pedler, Burgoyne i Boydell','Argyris i Schön','Hamel i Prahalad'],'Nazwa pochodzi od Dimensions of the Learning Organization Questionnaire.'],
['Firma płaci za szkolenia, ale nikt nie zmienia po nich sposobu pracy. Dlaczego trudno nazwać ją uczącą się?',['Wiedza nie wpływa na działanie organizacji','Szkolenia prowadzą osoby z zewnątrz','Firma nie ma działu badań','Uczyć się może tylko jednostka'],'Uczenie się organizacji widać w zmienionym działaniu.'],
['Które zachowanie szefa najbardziej blokuje uczenie się?',['Karanie za przyznanie się do błędu','Omawianie projektu po zakończeniu','Dzielenie się wnioskami między działami','Zachęcanie do małych eksperymentów'],'Gdy ludzie ukrywają błędy, organizacja nie ma się na czym uczyć.'],
['Który zestaw zawiera wyłącznie dyscypliny Sengego?',['Wspólna wizja, modele myślowe, uczenie się zespołu','Reputacja, architektura relacji, innowacyjność firmy','Planowanie, wykonanie, sprawdzenie, poprawa','Finanse, klienci, procesy wewnętrzne, rozwój'],'Reputacja i architektura to model Kaya, planowanie i sprawdzenie to PDCA, a finanse i klienci to BSC.'],
['Jaka jest typowa cecha organizacji uczącej się?',['Zdecentralizowane podejmowanie decyzji','Ścisła kontrola przepływu informacji','Unikanie eksperymentów','Wiedza dostępna tylko dla kierowników'],'Do tego dochodzą kultura wspierająca uczenie się i swobodny przepływ wiedzy.'],
['Kurierzy regularnie przekazują firmie uwagi klientów, a zarząd zmienia na ich podstawie usługę. Którą grupę cech z modelu Pedlera to pokazuje?',['Spojrzenie na zewnątrz','Spojrzenie do wewnątrz','Struktury','Strategia'],'Pracownicy, którzy mają kontakt z klientem, zbierają dla firmy sygnały z otoczenia.'],
['Na co kładą nacisk Pedler, Burgoyne i Boydell?',['Na uczenie się na napotkanych problemach','Na obniżanie kosztów dzięki dużej skali','Na podział pracy i ścisłą hierarchię','Na ochronę patentową wiedzy firmy'],'Ich model wyrósł z doświadczeń doradczych.']
]},
{id:'empatia',nr:11,n:'Mapa empatii',o:'Co klient słyszy, widzi, myśli i robi',
z:'formularz mapy z zajęć i ogólna wiedza',
m:`<p>Mapa empatii to narzędzie do zebrania na jednej kartce tego, co wiemy o użytkowniku. Pomaga spojrzeć na produkt jego oczami. Spopularyzował ją Dave Gray z firmy XPLANE. Używa się jej w Design thinking, w etapie empatyzacji, i przy projektowaniu usług.</p>
<h3>Perspektywy</h3>
<table><tr><th>Pole</th><th>Pytanie</th><th>Przykład: student szuka korepetycji</th></tr>
<tr><td><b>Słyszy</b></td><td>Co mówią znajomi, szef, influencerzy?</td><td>„Ten korepetytor jest świetny”</td></tr>
<tr><td><b>Widzi</b></td><td>Jakie jest otoczenie, co oferuje rynek?</td><td>dziesiątki podobnych ogłoszeń</td></tr>
<tr><td><b>Myśli i czuje</b></td><td>Co się liczy, jakie ma obawy i aspiracje?</td><td>boi się, że nie zda</td></tr>
<tr><td><b>Mówi i robi</b></td><td>Jak się zachowuje wobec innych?</td><td>mówi „mam czas”, a szuka ofert w nocy</td></tr>
<tr><td><b>Bóle</b> (pain)</td><td>Obawy, frustracje, przeszkody</td><td>niejasne ceny</td></tr>
<tr><td><b>Korzyści</b> (gain)</td><td>Pragnienia, potrzeby, miary sukcesu</td><td>zdany egzamin</td></tr></table>
<h3>Jak powstaje</h3>
<ul><li>Wybierasz jedną osobę albo jeden segment i stawiasz go w środku.</li><li>Zbierasz dane z wywiadów i obserwacji.</li><li>Zespół wypełnia pola karteczkami.</li><li>Szukacie sprzeczności, na przykład między tym, co osoba mówi, a tym, co robi.</li></ul>
<h3>Zalety i wady</h3><p>Jest szybka, tania i daje zespołowi wspólny obraz klienta. Bez badań staje się zbiorem domysłów zespołu.</p>
<p class="pul">Pułapka: persona opisuje, kim jest typowy klient (wiek, praca, cele). Mapa empatii opisuje, co on przeżywa. Często robi się je razem.</p>`,
q:[
['Do czego służy mapa empatii?',['Do zrozumienia potrzeb i przeżyć użytkownika','Do zaplanowania zadań projektu w czasie','Do pomiaru liczby wad w procesie','Do oceny wyników i potencjału pracowników'],'Zadania w czasie pokazuje wykres Gantta, wady mierzy Six Sigma, a pracowników ocenia 9-box.'],
['Który zestaw to perspektywy mapy empatii?',['Słyszy, widzi, myśli i czuje, mówi i robi','Mocne strony, słabe strony, szanse, zagrożenia','Finanse, klienci, procesy, rozwój','Zaplanuj, wykonaj, sprawdź, popraw'],'Pozostałe zestawy to SWOT, BSC i PDCA.'],
['Klientka mówi w wywiadzie, że cena nie ma znaczenia, ale zawsze wybiera najtańszą ofertę. Do którego pola trafia jej zachowanie?',['Mówi i robi','Słyszy','Widzi','Korzyści'],'To pole zbiera wypowiedzi i zachowania. Sprzeczność między nimi jest cenną wskazówką.'],
['„Rodzice powtarzają mu, że powinien znaleźć stabilną pracę”. Do którego pola to wpiszesz?',['Słyszy','Widzi','Mówi i robi','Korzyści'],'Słyszy obejmuje to, co mówi otoczenie: rodzina, znajomi, szef, media.'],
['Co wpisuje się w polu „bóle”?',['Obawy, frustracje i przeszkody użytkownika','Koszty, które firma poniesie na produkt','Błędy znalezione podczas testów produktu','Skargi pracowników na warunki pracy'],'Bóle i korzyści zawsze dotyczą osoby, dla której robimy mapę.'],
['W którym etapie Design thinking mapa empatii przydaje się najbardziej?',['Empatyzacja','Prototypowanie','Generowanie pomysłów','Testowanie'],'Mapa porządkuje to, czego zespół dowiedział się o użytkowniku, zanim zdefiniuje problem.'],
['Zespół wypełnił mapę empatii w godzinę, bez rozmowy z żadnym klientem. Jaki jest główny problem?',['Mapa zawiera domysły zespołu','Mapa jest zbyt szczegółowa','Mapa powinna obejmować budżet','Mapę może wypełnić tylko klient'],'Mapa ma wartość wtedy, gdy opiera się na wywiadach i obserwacji.'],
['Czym mapa empatii różni się od persony?',['Skupia się na przeżyciach i otoczeniu osoby','Opisuje wyłącznie wiek, płeć i dochód osoby','Dotyczy całego rynku, a persona jednej firmy','Powstaje po wprowadzeniu produktu na rynek'],'Persona to portret typowego klienta. Mapa pokazuje, co on słyszy, widzi, czuje i robi.']
]},
{id:'zakres',nr:12,n:'Pełzanie zakresu',o:'Scope creep, kamienie milowe, kontrola zmian',
z:'slajdy o projektach (trójkąt projektowy, wniosek o zmianę) i ogólna wiedza',
m:`<p>Pełzanie zakresu (scope creep) to stopniowe i niekontrolowane rozszerzanie projektu. Dochodzą nowe wymagania, a czas, budżet i zasoby zostają bez zmian.</p>
<h3>Przykład</h3><p>Firma zamawia prostą stronę internetową. W trakcie prosi o blog, potem o sklep, potem o wersję angielską. Każda prośba wydaje się mała. Termin i cena są stare, więc projekt się spóźnia.</p>
<h3>Przyczyny</h3><ul><li>niejasno opisany zakres na starcie</li><li>brak procedury zatwierdzania zmian</li><li>zgoda na „drobne” prośby klienta</li><li>za późne włączenie ważnych interesariuszy</li></ul>
<h3>Jak zapobiegać</h3><ul><li>spisać zakres i to, czego projekt nie obejmuje</li><li>rozpisać strukturę prac (WBS)</li><li>każdą zmianę prowadzić przez wniosek o zmianę (Change Request) z oceną wpływu na czas i koszt</li><li>sprawdzać postęp na kamieniach milowych</li></ul>
<h3>Trójkąt projektowy</h3><p>Czas, koszt i zakres są ze sobą związane. Większy zakres wymaga więcej czasu albo pieniędzy. Gdy ich nie dodasz, spada jakość.</p>
<h3>Kamienie milowe</h3><p>To ważne punkty kontrolne w harmonogramie. Mają datę i zerowy czas trwania. Przykłady: podpisanie umowy, zatwierdzenie projektu graficznego, zakończenie testów, premiera. Przy kamieniu milowym zespół sprawdza, czy zrobił to, co było w planie, więc szybciej zauważa pełzanie zakresu.</p>
<p class="pul">Pułapka: zmiana zakresu, którą zatwierdzono razem z nowym budżetem i terminem, nie jest pełzaniem zakresu. W Agile zmiany są normalne, bo trafiają do backlogu i mają priorytet.</p>`,
q:[
['Czym jest pełzanie zakresu?',['Niekontrolowanym rozszerzaniem projektu','Celowym skracaniem listy zadań','Opóźnieniem płatności od klienta','Podziałem projektu na krótkie sprinty'],'Zakres rośnie, a czas, budżet i zasoby pozostają bez zmian.'],
['Która sytuacja jest pełzaniem zakresu?',['Klient dorzuca kolejne funkcje bez zmiany terminu i ceny','Klient podpisuje aneks z nową funkcją, terminem i ceną','Zespół kończy zadanie wcześniej, niż zakładał plan','Kierownik zmienia wykonawcę jednego z zadań w planie'],'Aneks z nowym terminem i budżetem to kontrolowana zmiana.'],
['Czym jest kamień milowy?',['Ważnym punktem kontrolnym w harmonogramie','Najdłuższym zadaniem w całym projekcie','Zapasem czasu na nieprzewidziane problemy','Dokumentem opisującym ryzyka projektu'],'Kamień milowy wyznacza moment, na przykład odbiór etapu.'],
['Który element jest kamieniem milowym przy tworzeniu aplikacji?',['Zatwierdzenie prototypu przez klienta','Programowanie przez sześć tygodni','Codzienna praca zespołu graficznego','Budżet na reklamę w internecie'],'To jedno zdarzenie w czasie. Programowanie i praca grafików trwają, więc są zadaniami.'],
['Co najlepiej chroni projekt przed pełzaniem zakresu?',['Formalna procedura zatwierdzania zmian','Rezygnacja z kontaktu z klientem','Ukrywanie opóźnień przed sponsorem','Zwiększenie liczby osób w zespole'],'Wniosek o zmianę pokazuje, ile dodatkowego czasu i pieniędzy kosztuje nowe wymaganie.'],
['Zakres projektu urósł, a budżet i termin zostały takie same. Co według trójkąta projektowego jest najbardziej zagrożone?',['Jakość','Wizja firmy','Struktura własności','Liczba klientów'],'Czas, koszt i zakres są powiązane. Gdy rośnie tylko zakres, cierpi jakość.'],
['Jaka jest częsta przyczyna pełzania zakresu?',['Niejasno opisane wymagania na początku','Zbyt dokładna struktura podziału prac','Zbyt duża liczba kamieni milowych','Zatwierdzanie zmian przez sponsora'],'Gdy nie wiadomo, co projekt obejmuje, każda prośba wygląda na jego część.'],
['Jak kamienie milowe pomagają wykryć pełzanie zakresu?',['Pozwalają porównać wykonaną pracę z planem','Automatycznie wydłużają termin projektu','Zastępują opis zakresu i strukturę prac','Zabraniają klientowi zgłaszania uwag'],'Regularne sprawdzenie pokazuje prace, których nie było w planie.']
]},
{id:'ewolucja',nr:13,n:'Ewolucja zarządzania jakością',o:'Kontrola, QC, QA, TQM',
z:'Czerska, Szpitter, rozdz. 9 i 10; Klincewicz, rozdział o zarządzaniu operacyjnym',
m:`<p>Podejście do jakości rozwijało się w czterech poziomach. Każdy następny zawiera poprzednie. Kierunek zmian: od wykrywania wad do zapobiegania im i od jednego działu do całej firmy.</p>
<table><tr><th>Poziom</th><th>Na czym polega</th><th>Typowe działania</th></tr>
<tr><td><b>I. Kontrola</b> (inspection)</td><td>sprawdzenie gotowego wyrobu</td><td>sortowanie, złomowanie, naprawa, szukanie winnych</td></tr>
<tr><td><b>II. Sterowanie jakością</b> (QC)</td><td>nadzór nad procesem produkcji</td><td>badanie wyrobu, podstawowa statystyka, proste planowanie jakości</td></tr>
<tr><td><b>III. Zapewnienie jakości</b> (QA)</td><td>system, który zapobiega wadom</td><td>systemy jakości, analiza możliwych błędów (FMEA), koszty jakości, statystyczne sterowanie procesami</td></tr>
<tr><td><b>IV. Kompleksowe zarządzanie jakością</b> (TQM)</td><td>filozofia całej organizacji</td><td>praca zespołowa, zaangażowanie pracowników, dostawców i klientów, ciągłe doskonalenie</td></tr></table>
<h3>Przedstawiciele</h3>
<ul><li><b>Shewhart:</b> karty kontrolne, sterowanie zmiennością procesu. Kojarz go z QC.</li><li><b>Deming:</b> cykl PDCA, 14 zasad, orientacja na klienta.</li><li><b>Juran:</b> trylogia jakości, czyli planowanie, kontrola i doskonalenie.</li><li><b>Feigenbaum:</b> kompleksowe sterowanie jakością (TQC, 1961). Za jakość odpowiada całe przedsiębiorstwo.</li><li><b>Crosby:</b> „zero błędów”. Jakość to zgodność z wymaganiami.</li><li><b>Ishikawa:</b> koła jakości, siedem narzędzi, diagram ryby.</li></ul>
<p>Dorobek Deminga, Jurana i Crosby’ego stworzył podstawy TQM.</p>
<h3>Przykład: piekarnia</h3><p>Kontrola: odrzuca spalone bochenki. QC: mierzy temperaturę pieca podczas pieczenia. QA: ma procedury i szkolenia, które zapobiegają spaleniu. TQM: wszyscy, od dostawcy mąki po sprzedawcę, stale poprawiają pracę pod potrzeby klienta.</p>
<p class="pul">Pułapka: TQC Feigenbauma to sterowanie, TQM to zarządzanie. TQC jest poprzednikiem TQM. Nie myl też QC (nadzór nad procesem i wyrobem) z QA (system zapobiegania).</p>`,
q:[
['Jaka jest właściwa kolejność poziomów ewolucji zarządzania jakością?',['Kontrola, sterowanie, zapewnienie, TQM','Sterowanie, kontrola, TQM, zapewnienie','Zapewnienie, kontrola, sterowanie, TQM','TQM, zapewnienie, sterowanie, kontrola'],'Po angielsku: inspection, QC, QA, TQM.'],
['Fabryka sprawdza gotowe wyroby, wadliwe złomuje i szuka winnego. Na którym jest poziomie?',['Kontrola (inspection)','Sterowanie jakością (QC)','Zapewnienie jakości (QA)','Kompleksowe zarządzanie (TQM)'],'Działanie po fakcie, sortowanie i złomowanie to poziom pierwszy.'],
['Co wyróżnia TQM na tle wcześniejszych poziomów?',['Udział całej organizacji, dostawców i klientów','Odpowiedzialność jednego działu kontroli','Sprawdzanie każdego gotowego wyrobu','Rezygnacja z pomiarów i statystyki'],'TQM to filozofia całej firmy, oparta na zaangażowaniu i ciągłym doskonaleniu.'],
['Kto stosował karty kontrolne do sterowania zmiennością procesu?',['W.A. Shewhart','P.B. Crosby','K. Ishikawa','F. Laloux'],'Shewhart pracował w Bell Laboratories. Na jego pracach oparł się Deming.'],
['Z kim kojarzy się hasło „zero błędów”?',['Z Crosbym','Z Juranem','Z Demingiem','Z Feigenbaumem'],'Crosby uważał, że nie ma dopuszczalnego poziomu wad, a jakość to zgodność z wymaganiami.'],
['Co tworzy trylogię Jurana?',['Planowanie, kontrola i doskonalenie jakości','Zadowolenie klienta, dostawcy i pracownika','Marnotrawstwo, nierównomierność i przeciążenie','Jakość produktu, procesu i całego systemu'],'Marnotrawstwo, nierównomierność i przeciążenie to 3M Toyoty: muda, mura, muri.'],
['Firma przed startem produkcji analizuje możliwe błędy, szkoli ludzi i wdraża system jakości, żeby wady nie powstały. Który to poziom?',['Zapewnienie jakości (QA)','Kontrola (inspection)','Sterowanie jakością (QC)','Kontrola końcowa'],'Zapobieganie przez system to QA. Do TQM brakuje zaangażowania całej organizacji i partnerów.'],
['Kto wprowadził pojęcie kompleksowego sterowania jakością (TQC)?',['A.V. Feigenbaum','W.E. Deming','K. Ishikawa','J.M. Juran'],'Feigenbaum twierdził, że za jakość odpowiadają wszystkie komórki przedsiębiorstwa.'],
['Dlaczego firmy odeszły od samej kontroli gotowych wyrobów?',['Była kosztowna i nie usuwała wszystkich wad','Była zakazana przez normy serii ISO 9000','Wymagała zbyt dużego udziału klientów','Dawała zbyt niski poziom zmienności'],'Nawet stuprocentowa kontrola nie gwarantuje braku wad, więc zaczęto im zapobiegać.']
]},
{id:'ishikawa',nr:15,n:'Diagram Ishikawy',o:'Rybia ość, kategorie 6M, szukanie przyczyn',
z:'Czerska, Szpitter, rozdz. 9; Hopej, Kral, rozdział o TQM; ogólna wiedza',
m:`<p>Diagram Ishikawy, czyli diagram rybiej ości (fishbone) albo przyczynowo-skutkowy, porządkuje możliwe przyczyny jednego problemu. Stworzył go Kaoru Ishikawa, japoński specjalista od jakości.</p>
<h3>Elementy</h3><ul><li><b>Głowa ryby:</b> problem, czyli skutek</li><li><b>Kręgosłup:</b> pozioma linia prowadząca do problemu</li><li><b>Duże ości:</b> kategorie przyczyn</li><li><b>Małe ości:</b> konkretne przyczyny i przyczyny tych przyczyn</li></ul>
<h3>Kategorie 6M</h3>
<table><tr><th>Kategoria</th><th>Przykład: zimna pizza w dostawie</th></tr>
<tr><td><b>Man</b> (ludzie)</td><td>nowy kurier nie zna miasta</td></tr><tr><td><b>Machine</b> (maszyny)</td><td>zepsuta torba termiczna</td></tr><tr><td><b>Material</b> (materiał)</td><td>cienkie pudełka</td></tr><tr><td><b>Method</b> (metoda)</td><td>pięć zamówień w jednym kursie</td></tr><tr><td><b>Measurement</b> (pomiar)</td><td>nikt nie mierzy czasu dostawy</td></tr><tr><td><b>Mother Nature</b> (otoczenie)</td><td>mróz i korki</td></tr></table>
<p>Wersja 5M pomija otoczenie. Czasem spotkasz też Management (zarządzanie). Kategorie można dopasować do branży.</p>
<h3>Jak go zrobić</h3><p>Nazwij problem, wybierz kategorie, zrób burzę mózgów, dopytuj „dlaczego?” (metoda 5 Why), wskaż najważniejsze przyczyny i sprawdź je na danych.</p>
<h3>Zastosowanie, zalety, wady</h3><p>Reklamacje, wady produktu, opóźnienia, wypadki. Jest prosty i angażuje zespół. Pokazuje możliwe przyczyny, ale nie mówi, które działają najmocniej. Dlatego łączy się go z diagramem Pareto.</p>
<h3>Ishikawa stworzył też</h3><p>Koła jakości, czyli małe grupy pracowników rozwiązujące problemy z jakością. Opisał siedem narzędzi: analiza Pareto, diagram ryby, stratyfikacja, wykresy ilościowe, histogramy, diagramy rozproszenia, karty kontrolne.</p>
<p class="pul">Pułapka: w głowie ryby stoi skutek. Rozwiązań na diagramie się nie wpisuje.</p>`,
q:[
['Do czego służy diagram Ishikawy?',['Do uporządkowania możliwych przyczyn problemu','Do pokazania terminów zadań w projekcie','Do obliczenia liczby wad na milion możliwości','Do opisania modelu biznesowego firmy'],'Dlatego nazywa się go też diagramem przyczynowo-skutkowym.'],
['Co znajduje się w głowie ryby?',['Problem, czyli skutek','Najważniejsza przyczyna','Proponowane rozwiązanie','Osoba odpowiedzialna'],'Ości prowadzą od przyczyn do skutku.'],
['Co oznaczają główne ości diagramu?',['Kategorie przyczyn','Etapy projektu','Rodzaje klientów','Kolejne terminy'],'Najczęściej są to kategorie 5M albo 6M.'],
['Restauracja bada przyczyny długiego czekania na danie. „Piekarnik nagrzewa się za wolno” należy do kategorii:',['Machine','Man','Method','Measurement'],'Machine obejmuje maszyny i sprzęt.'],
['„Nikt nie zapisuje, ile trwa obsługa zgłoszenia”. Do której kategorii 6M to pasuje?',['Measurement','Material','Mother Nature','Machine'],'Measurement to pomiary i dane, także ich brak.'],
['Której kategorii brakuje w zestawie: Man, Machine, Material, Method, Measurement, żeby powstało 6M?',['Mother Nature','Marketing','Money','Motivation'],'Mother Nature to otoczenie, na przykład pogoda, temperatura, hałas.'],
['Zespół ma na diagramie 30 przyczyn i chce wybrać te, które powodują najwięcej wad. Po co powinien sięgnąć?',['Po diagram Pareto','Po mapę empatii','Po wykres Gantta','Po model 9-box'],'Ishikawa pokazuje możliwe przyczyny, a Pareto ustawia je według wagi na podstawie danych.'],
['Co jeszcze jest pomysłem Kaoru Ishikawy?',['Koła jakości','Karta wyników','Teoria X i Y','Cele SMART'],'Koła jakości to małe grupy pracowników, które wspólnie rozwiązują problemy.'],
['Co jest ograniczeniem diagramu Ishikawy?',['Sam nie pokazuje, która przyczyna jest najważniejsza','Można na nim umieścić tylko jedną kategorię przyczyn','Nadaje się wyłącznie do problemów w produkcji','Wymaga specjalnego programu i znajomości statystyki'],'Przyczyny trzeba potem sprawdzić na danych. Narzędzie działa też w usługach i wystarczy do niego kartka.']
]},
{id:'pareto',nr:16,n:'Zasada Pareto',o:'80/20 i diagram Pareto',
z:'Latusek, rozdział o podejściu systemowym; Czerska, Szpitter, rozdz. 9; ogólna wiedza',
m:`<p>Zasada Pareto (80/20) mówi, że około 80% skutków wynika z około 20% przyczyn. Nazwa pochodzi od Vilfreda Pareta, włoskiego ekonomisty i socjologa. Zauważył, że około 80% ziemi we Włoszech należy do około 20% ludzi. Do zarządzania jakością przeniósł tę zasadę Joseph Juran.</p>
<h3>Przykłady</h3><ul><li>20% klientów daje 80% przychodów</li><li>20% rodzajów usterek powoduje 80% reklamacji</li><li>20% produktów daje 80% sprzedaży</li></ul>
<h3>Diagram Pareto</h3><ul><li><b>Słupki:</b> przyczyny ułożone od największej do najmniejszej</li><li><b>Linia:</b> skumulowany procent, rośnie do 100%</li></ul>
<h3>Jak go zrobić</h3><p>Zbierz dane o przyczynach, policz je, ułóż malejąco, oblicz procent skumulowany, zaznacz przyczyny do około 80%.</p>
<table><tr><th>Reklamacje sklepu (100)</th><th>Liczba</th><th>Razem</th></tr><tr><td>Spóźniona dostawa</td><td>50</td><td>50%</td></tr><tr><td>Uszkodzona paczka</td><td>30</td><td>80%</td></tr><tr><td>Zły rozmiar</td><td>10</td><td>90%</td></tr><tr><td>Błąd na fakturze</td><td>6</td><td>96%</td></tr><tr><td>Inne</td><td>4</td><td>100%</td></tr></table>
<p>Dwie pierwsze przyczyny dają 80% reklamacji. Od nich firma zaczyna.</p>
<h3>Po co</h3><p>Do ustalania priorytetów. Przy małych zasobach zajmujesz się tym, co daje największy efekt.</p>
<p class="pul">Pułapka: 80 i 20 to przybliżenie, czasem wychodzi 70/30 albo 90/10. Te liczby nie muszą sumować się do 100, bo jedna dotyczy skutków, a druga przyczyn.</p>`,
q:[
['Co mówi zasada Pareto?',['Mała część przyczyn powoduje większość skutków','Wszystkie przyczyny mają podobny wpływ na skutek','Większość przyczyn powoduje większość skutków','Każdy skutek ma dokładnie jedną przyczynę'],'W przybliżeniu 20% przyczyn odpowiada za 80% skutków.'],
['Jak ułożone są słupki na diagramie Pareto?',['Od największego do najmniejszego','Według kolejności w czasie','W porządku alfabetycznym','Od najmniejszego do największego'],'Dzięki temu od razu widać najważniejsze przyczyny.'],
['Co pokazuje linia na diagramie Pareto?',['Skumulowany udział procentowy','Średnią liczbę wad','Dopuszczalny poziom błędów','Prognozę na kolejny rok'],'Linia dodaje udziały kolejnych przyczyn i dochodzi do 100%.'],
['Firma ma 200 reklamacji: 110 za opóźnienia, 50 za uszkodzenia, 40 z pozostałych powodów. Jaki udział mają dwie pierwsze przyczyny?',['80%','55%','75%','160%'],'(110 + 50) / 200 = 0,8, czyli 80%.'],
['Co powinien zrobić menedżer, który stosuje zasadę Pareto?',['Zacząć od kilku najważniejszych przyczyn','Rozwiązywać wszystkie problemy naraz','Zacząć od problemów najłatwiejszych','Usunąć 80% produktów z oferty'],'Zasada służy do ustalania priorytetów.'],
['Kto przeniósł zasadę Pareto do zarządzania jakością?',['Joseph Juran','Henry Gantt','Eric Ries','Frederic Laloux'],'Juran nadał jej nazwę od Vilfreda Pareta, który badał podział bogactwa.'],
['Który przykład pokazuje zasadę Pareto?',['Kilku dużych klientów daje większość przychodów','Każdy klient kupuje co miesiąc za podobną kwotę','Przychody firmy rosną co roku o równe 20%','Co piąty klient rezygnuje z usługi po roku'],'Mała grupa odpowiada za większość wyniku.'],
['Firma zbadała dane i wyszło, że 25% usterek powoduje 75% kosztów. Czy to przeczy zasadzie Pareto?',['Nie, bo 80/20 to przybliżenie','Tak, bo musi wyjść dokładnie 80/20','Tak, bo zasada nie dotyczy kosztów','Nie, bo suma zawsze musi dać 100'],'Liczy się nierówny rozkład. Liczby dotyczą różnych rzeczy, więc suma 100 jest przypadkiem.']
]},
{id:'sixsigma',nr:17,n:'Six Sigma',o:'DPU, DPMO i DMAIC, z obliczeniami',
z:'Czerska, Szpitter, rozdz. 11; Klincewicz; wzór na DPU z ogólnej wiedzy',
m:`<p>Six Sigma to metoda poprawy procesów, która opiera się na pomiarach i statystyce. Ma zmniejszyć zmienność procesu i liczbę wad. Poziom 6 sigma oznacza <b>3,4 wady na milion możliwości</b>.</p>
<h3>Kto</h3><ul><li><b>Motorola</b>, lata 80. XX wieku: pierwsze wdrożenie</li><li><b>Mikel Harry:</b> podręcznik nazywa go twórcą koncepcji. Inne źródła wskazują też Billa Smitha z Motoroli</li><li><b>Jack Welch:</b> rozpowszechnił metodę w General Electric</li></ul>
<h3>Założenia</h3><ul><li>decyzje na podstawie danych</li><li>zapobieganie wadom w procesie</li><li>CTQ, czyli cecha krytyczna dla jakości, ustalana według potrzeb klienta</li><li>wyższa jakość obniża koszty</li><li>zaangażowanie kierownictwa</li></ul>
<h3>Wskaźniki</h3><ul><li><b>DPU</b> = wady / jednostki</li><li><b>DPO</b> = wady / (jednostki × możliwości wady w jednostce)</li><li><b>DPMO</b> = DPO × 1 000 000</li></ul>
<p><b>Przykład.</b> Pizzeria sprawdza 500 zamówień. W każdym może pójść źle 5 rzeczy. Znaleziono 25 wad.<br>DPU = 25 / 500 = 0,05<br>DPO = 25 / (500 × 5) = 0,01<br>DPMO = 0,01 × 1 000 000 = 10 000</p>
<p><b>COPQ</b> to koszt złej jakości: poprawki, reklamacje, zwroty. Niższy COPQ oznacza wyższy zysk.</p><p>Wartość 3,4 zakłada, że średnia procesu przesuwa się w czasie o <b>1,5 sigmy</b>. Źródło obu informacji: notatki studenckie z wcześniejszych roczników i ogólna wiedza.</p>
<h3>DMAIC</h3>
<table><tr><th>Etap</th><th>Co robisz</th></tr><tr><td><b>Define</b> (definiuj)</td><td>określasz problem i CTQ</td></tr><tr><td><b>Measure</b> (mierz)</td><td>mierzysz obecny stan procesu</td></tr><tr><td><b>Analyze</b> (analizuj)</td><td>szukasz przyczyn wad w danych</td></tr><tr><td><b>Improve</b> (usprawnij)</td><td>wdrażasz rozwiązanie</td></tr><tr><td><b>Control</b> (kontroluj)</td><td>pilnujesz, żeby poprawa się utrzymała</td></tr></table>
<h3>Role</h3><p><b>Champion</b> z kierownictwa wspiera i wybiera projekty. <b>Master black belt</b> uczy. <b>Black belt</b> prowadzi projekty na pełny etat. <b>Green belt</b> pomaga i łączy to ze swoją zwykłą pracą.</p>
<p class="pul">Pułapka: DPU nie uwzględnia liczby możliwości, DPMO tak. Druga pułapka: DMAIC poprawia istniejący proces, a Improve jest przed Control.</p>`,
q:[
['Ile wad na milion możliwości oznacza poziom 6 sigma?',['3,4','6','34','6 000'],'To najważniejsza liczba w tym temacie: 3,4 DPMO.'],
['Co oznacza skrót DMAIC?',['Definiuj, mierz, analizuj, usprawnij, kontroluj','Decyduj, mierz, akceptuj, inwestuj, kontroluj','Definiuj, motywuj, analizuj, integruj, koordynuj','Deleguj, monitoruj, adaptuj, innowuj, komunikuj'],'Po angielsku: Define, Measure, Analyze, Improve, Control.'],
['W 200 produktach znaleziono 10 wad. Ile wynosi DPU?',['0,05','0,5','20','50 000'],'DPU = wady / jednostki = 10 / 200 = 0,05.'],
['Sprawdzono 1000 formularzy. Każdy ma 10 pól, w których może być błąd. Znaleziono 50 błędów. Ile wynosi DPMO?',['5 000','50 000','500','0,05'],'DPO = 50 / (1000 × 10) = 0,005. Razy milion daje 5000. Wynik 50 000 wychodzi, gdy zapomnisz o 10 możliwościach.'],
['Czym DPMO różni się od DPU?',['Uwzględnia liczbę możliwości powstania wady','Uwzględnia koszt naprawy każdej wady','Dotyczy tylko usług, a DPU produktów','Mierzy zadowolenie klienta z produktu'],'Dzięki temu DPMO pozwala porównać procesy o różnej złożoności.'],
['Zespół wdrożył poprawkę i teraz stale monitoruje proces, żeby wady nie wróciły. Który to etap DMAIC?',['Control','Improve','Measure','Analyze'],'Utrzymanie efektu to ostatni etap.'],
['W której firmie wprowadzono Six Sigma w latach 80. XX wieku?',['Motorola','Toyota','Zappos','IBM'],'General Electric rozpowszechnił ją później. Toyota kojarzy się z lean i kaizen.'],
['Kto w Six Sigma prowadzi projekty na pełny etat?',['Black belt','Green belt','Champion','Członek zespołu'],'Green belt łączy projekty ze zwykłymi obowiązkami, a champion wspiera z poziomu kierownictwa.'],
['Które zdanie pasuje do Six Sigma?',['Wyższa jakość może obniżać koszty','Wysoka jakość zawsze musi więcej kosztować','Najważniejsza jest kontrola gotowych wyrobów','Decyzje opierają się na intuicji ekspertów'],'Mniej wad oznacza mniej poprawek, odpadów i reklamacji.'],
['Czym jest CTQ?',['Cechą krytyczną dla jakości','Całkowitym kosztem kontroli','Centrum treningu jakości','Czasem trwania procesu'],'Critical to Quality, czyli cecha, na której klientowi najbardziej zależy.']
]},
{id:'turkus',nr:18,n:'Organizacja turkusowa',o:'Kolory Laloux i turkusowy lider',
z:'ogólna wiedza (książka „Pracować inaczej” F. Laloux). Brak slajdów i opisu w podręcznikach',
m:`<p>Frederic Laloux opisał w książce „Reinventing Organizations” (2014, po polsku „Pracować inaczej”) rozwój organizacji. Każdy etap ma kolor.</p>
<table><tr><th>Kolor i metafora</th><th>Cechy</th><th>Przykład</th></tr>
<tr><td><b>Czerwony</b><br>wilcze stado</td><td>siła i strach, władza wodza</td><td>mafia, gang</td></tr>
<tr><td><b>Bursztynowy</b><br>armia</td><td>hierarchia, stałe role, procedury</td><td>wojsko, urząd, Kościół</td></tr>
<tr><td><b>Pomarańczowy</b><br>maszyna</td><td>cele, zysk, innowacje, nagradzanie wyników</td><td>korporacja</td></tr>
<tr><td><b>Zielony</b><br>rodzina</td><td>wartości, równość, upoważnianie pracowników</td><td>firma mocno oparta na kulturze</td></tr>
<tr><td><b>Turkusowy</b><br>żywy organizm</td><td>samozarządzanie, pełnia, cel ewolucyjny</td><td>Buurtzorg</td></tr></table>
<h3>Trzy cechy turkusu</h3><ul><li><b>Samozarządzanie:</b> zespoły decydują bez szefów. Przed decyzją pytasz o radę ekspertów i osoby, których ona dotyczy (proces doradczy).</li><li><b>Pełnia:</b> człowiek może być w pracy sobą, bez zawodowej maski.</li><li><b>Cel ewolucyjny:</b> firma słucha, w którą stronę się rozwija. Zysk jest skutkiem ubocznym.</li></ul>
<h3>Turkusowy lider</h3><p>Ufa ludziom, tworzy im warunki, słucha i jest wzorem. Nie wydaje poleceń i nie kontroluje. Broni zasad samozarządzania.</p>
<h3>Przykłady</h3><p>Buurtzorg (holenderska opieka pielęgniarska, małe samodzielne zespoły), Morning Star (przetwórstwo pomidorów), FAVI (francuska odlewnia).</p>
<h3>Zalety i wady</h3><p>Zaangażowanie, szybkie decyzje blisko klienta. Trudne we wdrożeniu, wymaga dojrzałości i zgody właścicieli.</p>
<p class="pul">Pułapka: zielona firma nadal ma hierarchię, tylko oddaje część decyzji w dół. Turkusowa działa bez stałej hierarchii szefów. Metafora rodziny to zielony, żywy organizm to turkus.</p>`,
q:[
['Która kolejność etapów według Laloux jest poprawna?',['Czerwony, bursztynowy, pomarańczowy, zielony, turkusowy','Bursztynowy, czerwony, zielony, pomarańczowy, turkusowy','Czerwony, pomarańczowy, bursztynowy, turkusowy, zielony','Zielony, czerwony, bursztynowy, pomarańczowy, turkusowy'],'Od siły wodza, przez hierarchię i zysk, do wartości i samozarządzania.'],
['Jakie są trzy cechy organizacji turkusowej?',['Samozarządzanie, pełnia, cel ewolucyjny','Hierarchia, procedury, kontrola wyników','Zysk, konkurencja, nagradzanie wyników','Równość, konsensus, silny lider u góry'],'Laloux nazywa je przełomami turkusu.'],
['Firma działa jak maszyna: stawia cele, mierzy wyniki, płaci premie i walczy o zysk. Jaki to kolor?',['Pomarańczowy','Bursztynowy','Zielony','Czerwony'],'Bursztynowy to stałe role i procedury, bez takiego nacisku na wyniki i innowacje.'],
['Jaka metafora opisuje organizację zieloną?',['Rodzina','Żywy organizm','Maszyna','Armia'],'Żywy organizm to turkus, maszyna to pomarańcz, armia to bursztyn.'],
['Pracownik turkusowej firmy chce kupić drogi sprzęt. Co robi?',['Pyta o radę ekspertów i zainteresowanych, potem decyduje','Składa wniosek i czeka, aż dyrektor podpisze zgodę','Zwołuje głosowanie wszystkich pracowników całej firmy','Kupuje sprzęt od razu i nikogo o tym nie informuje'],'To proces doradczy. Rady trzeba wysłuchać, ale decyzja należy do pracownika.'],
['Jak zachowuje się turkusowy lider?',['Tworzy warunki i ufa zespołom','Rozdziela zadania i sprawdza ich wykonanie','Podejmuje wszystkie ważne decyzje','Motywuje głównie premiami i karami'],'Lider wspiera samozarządzanie i jest wzorem dla innych.'],
['Która organizacja jest częstym przykładem turkusu?',['Buurtzorg','Ford z początku XX wieku','Armia','Urząd skarbowy'],'Buurtzorg to holenderska opieka pielęgniarska oparta na małych samodzielnych zespołach.'],
['Czym jest zysk w organizacji turkusowej?',['Skutkiem dobrego realizowania celu','Najważniejszym celem działania firmy','Czymś, czego firma stara się unikać','Jedyną miarą pracy zespołów'],'Zysk jest potrzebny, ale firma istnieje dla swojego celu.'],
['Czym turkus różni się od zieleni?',['Rezygnuje ze stałej hierarchii szefów','Wprowadza ścisłe procedury pracy','Skupia się bardziej na zysku firmy','Oddaje całą władzę założycielowi'],'Zielone firmy upoważniają pracowników, ale piramida stanowisk zostaje.']
]},
{id:'talenty',nr:19,n:'Zarządzanie talentami',o:'Koncepcje i macierz 9-box',
z:'ogólna wiedza. Brak slajdów, podręczniki tylko wspominają temat',
m:`<p>Zarządzanie talentami to przyciąganie, rozwijanie i zatrzymywanie osób, które są szczególnie ważne dla wyników firmy. Temat stał się głośny po raporcie McKinsey o „wojnie o talenty” (1997).</p>
<h3>Dwie główne koncepcje</h3>
<table><tr><th></th><th>Ekskluzywna</th><th>Inkluzywna</th></tr><tr><td><b>Kto jest talentem</b></td><td>wybrana, mała grupa</td><td>każdy pracownik</td></tr><tr><td><b>Działania</b></td><td>osobne programy dla najlepszych</td><td>rozwój mocnych stron wszystkich</td></tr><tr><td><b>Zaleta</b></td><td>pieniądze idą tam, gdzie efekt jest największy</td><td>większe zaangażowanie i poczucie sprawiedliwości</td></tr><tr><td><b>Ryzyko</b></td><td>zniechęcenie pominiętych</td><td>wysoki koszt, brak priorytetów</td></tr></table>
<p>Trzecie podejście zaczyna od <b>kluczowych stanowisk</b>. Firma najpierw ustala, które stanowiska najmocniej wpływają na strategię, a potem szuka na nie najlepszych osób.</p>
<h3>Etapy</h3><p>Pozyskanie, rozpoznanie talentów, rozwój (mentoring, trudne projekty), zatrzymanie, plan sukcesji.</p>
<h3>Macierz 9-box</h3><p>Siatka 3 × 3. Jedna oś to <b>wyniki</b> (co pracownik osiąga dziś), druga to <b>potencjał</b> (co może osiągnąć w przyszłości). Każda oś ma poziom niski, średni i wysoki.</p>
<table><tr><th>Potencjał</th><th>Niskie wyniki</th><th>Średnie wyniki</th><th>Wysokie wyniki</th></tr>
<tr><td><b>Wysoki</b></td><td>zagadka: sprawdź przyczynę, zmień rolę</td><td>przyszły lider: rozwijaj</td><td>gwiazda: awans, sukcesja</td></tr>
<tr><td><b>Średni</b></td><td>wspieraj i obserwuj</td><td>solidny pracownik</td><td>mocny pracownik: nowe wyzwania</td></tr>
<tr><td><b>Niski</b></td><td>plan naprawczy albo rozstanie</td><td>stabilny wykonawca</td><td>ekspert: doceniaj, zatrzymaj</td></tr></table>
<p>Nazwy pól różnią się w zależności od firmy. Macierz służy do planowania sukcesji, rozwoju i rozmów kadrowych.</p>
<h3>Wady 9-box</h3><p>Potencjał trudno zmierzyć, oceny bywają subiektywne, a etykieta może przylgnąć do pracownika.</p>
<p class="pul">Pułapka: wysokie wyniki nie oznaczają wysokiego potencjału. Najlepszy sprzedawca może nie nadawać się na szefa sprzedaży.</p>`,
q:[
['Jakie dwa wymiary ma macierz 9-box?',['Wyniki i potencjał','Staż i wynagrodzenie','Wiedza i lojalność','Produkty i rynki'],'Produkty i rynki to osie macierzy Ansoffa.'],
['Do czego firma używa macierzy 9-box?',['Do planowania rozwoju i sukcesji pracowników','Do wyboru rynków, na które chce wejść','Do znalezienia przyczyn wad produktu','Do rozpisania zadań w harmonogramie'],'Macierz porządkuje pracowników i podpowiada, w kogo i jak inwestować.'],
['Pracownica osiąga świetne wyniki i ma wysoki potencjał. Co powinna zrobić firma?',['Przygotować ją do awansu i większej roli','Zostawić ją bez zmian, bo radzi sobie sama','Objąć ją planem naprawczym','Przenieść ją do łatwiejszych zadań'],'To gwiazda, czyli kandydatka do sukcesji. Bez wyzwań może odejść.'],
['Nowy pracownik ma wysoki potencjał, ale niskie wyniki. Jaka reakcja jest najlepsza?',['Znaleźć przyczynę i dać wsparcie','Od razu zakończyć współpracę','Awansować go na kierownika','Uznać go za eksperta w dziedzinie'],'Powodem może być źle dobrana rola, krótki staż albo słabe wdrożenie.'],
['Firma uznaje, że każdy pracownik ma talent, i rozwija wszystkich. Jaka to koncepcja?',['Inkluzywna','Ekskluzywna','Kluczowych stanowisk','Naukowego zarządzania'],'Podejście ekskluzywne wybiera małą grupę najlepszych.'],
['Jakie jest ryzyko podejścia ekskluzywnego?',['Zniechęcenie osób spoza wybranej grupy','Brak pieniędzy dla najlepszych osób','Zbyt równe traktowanie pracowników','Brak możliwości wskazania talentów'],'Pominięci mogą czuć się gorsi i mniej się starać.'],
['Świetny programista nie chce kierować ludźmi i nie ma do tego predyspozycji. Wyniki ma wysokie, potencjał kierowniczy niski. Co zrobić?',['Docenić go i rozwijać jako eksperta','Awansować go na szefa działu','Obniżyć ocenę jego wyników','Skierować go na plan naprawczy'],'Awans na szefa byłby błędem. Firma powinna zadbać, żeby ekspert został.'],
['Od czego zaczyna podejście oparte na kluczowych stanowiskach?',['Od ustalenia, które role najmocniej wpływają na strategię','Od wyrównania wynagrodzeń wszystkich pracowników','Od zwolnienia osób z najniższymi wynikami w firmie','Od szkolenia wszystkich pracowników w tym samym zakresie'],'Dopiero potem firma szuka osób, które najlepiej obsadzą te stanowiska.'],
['Co jest słabością macierzy 9-box?',['Subiektywna ocena potencjału','Brak miejsca na wyniki pracy','Zbyt duża liczba osi','Pomijanie najlepszych osób'],'Wyniki da się zmierzyć, a potencjał jest prognozą oceniającego.']
]},
{id:'holakracja',nr:20,n:'Holakracja',o:'Role, kręgi i władza zapisana w zasadach',
z:'ogólna wiedza (Brian Robertson, „Holacracy”). Brak slajdów i opisu w podręcznikach',
m:`<p>Holakracja (holokracja) to system zarządzania, w którym władza należy do ról i kręgów, a nie do szefów. Zasady spisuje konstytucja holakracji. Stworzył ją Brian Robertson w firmie Ternary Software. Nazwę ogłoszono w 2007 roku.</p>
<p>Nazwa pochodzi od słowa <b>holon</b> (Arthur Koestler): całość, która jest zarazem częścią większej całości.</p>
<h3>Struktura</h3><ul><li><b>Rola:</b> ma cel, obszar decyzji i zakres odpowiedzialności. Jedna osoba może mieć kilka ról.</li><li><b>Krąg:</b> grupa ról ze wspólnym celem. Sam decyduje, jak pracuje. Mniejsze kręgi leżą w większych.</li><li><b>Łącznicy:</b> łącznik wiodący (lead link) wnosi do kręgu cele z szerszego kręgu. Łącznik reprezentujący (rep link) niesie sprawy kręgu wyżej.</li></ul>
<h3>Jak działa</h3><ul><li><b>Napięcie:</b> różnica między tym, co jest, a tym, co mogłoby być. Każdy może je zgłosić.</li><li><b>Spotkanie zarządcze</b> (governance): zmienia role i zasady.</li><li><b>Spotkanie taktyczne:</b> bieżąca praca i przeszkody.</li><li>Propozycja przechodzi, gdy nikt nie zgłosi uzasadnionego sprzeciwu, że zaszkodzi. Pełna zgoda wszystkich nie jest potrzebna.</li></ul>
<h3>Zalety i wady</h3><table><tr><th>Zalety</th><th>Wady</th></tr><tr><td>szybkie decyzje blisko problemu</td><td>dużo reguł do nauczenia</td></tr><tr><td>jasne role i odpowiedzialność</td><td>dużo spotkań na początku</td></tr><tr><td>łatwa zmiana struktury</td><td>niejasne awanse i płace</td></tr><tr><td>samodzielność pracowników</td><td>opór menedżerów, odejścia</td></tr></table>
<h3>Przykłady</h3><p>Zappos (sklep z butami, wdrożenie od 2013 roku, część pracowników odeszła). Medium zrezygnowało z holakracji w 2016 roku.</p>
<p class="pul">Pułapka: holakracja ma strukturę i dużo reguł. Znikają szefowie, zasady zostają. Turkus to szersza filozofia organizacji, a holakracja to jeden konkretny system samozarządzania.</p>`,
q:[
['Do kogo należy władza w holakracji?',['Do ról i kręgów opisanych w zasadach','Do dyrektora generalnego i zarządu','Do pracowników z najdłuższym stażem','Do wszystkich, przez ciągłe głosowanie'],'Uprawnienia wynikają z konstytucji i opisu roli.'],
['Kto stworzył holakrację?',['Brian Robertson','Frederic Laloux','Peter Senge','Tony Hsieh'],'Laloux opisał turkus, Senge organizację uczącą się, a Tony Hsieh wdrożył holakrację w Zappos.'],
['Czym jest krąg?',['Samodzielną grupą ról ze wspólnym celem','Spotkaniem całej firmy raz w roku','Grupą menedżerów najwyższego szczebla','Zespołem do kontroli jakości produktów'],'Kręgi mogą zawierać mniejsze kręgi, tak jak holony.'],
['Pracownica prowadzi media społecznościowe i jednocześnie organizuje szkolenia. Jak opisze to holakracja?',['Jedna osoba pełni dwie role','Jedna osoba zajmuje dwa etaty','Pracownica jest szefową dwóch działów','Pracownica łamie zasadę jednej roli'],'Holakracja oddziela osobę od roli. Jedna osoba może mieć ich kilka.'],
['Co w holakracji oznacza „napięcie”?',['Różnicę między stanem obecnym a możliwym','Osobisty konflikt między pracownikami','Stres wywołany zbyt krótkim terminem','Spór właścicieli o podział zysku'],'Zgłoszone napięcie uruchamia zmianę roli lub zasad.'],
['Gdzie zmienia się role i zasady kręgu?',['Na spotkaniu zarządczym','Na spotkaniu taktycznym','Na rozmowie z prezesem','Na walnym zgromadzeniu'],'Spotkania taktyczne dotyczą bieżącej pracy.'],
['Która firma jest znana z wdrożenia holakracji?',['Zappos','Motorola','Toyota','McDonald’s'],'Motorola kojarzy się z Six Sigma, a Toyota z lean.'],
['Co jest wadą holakracji?',['Dużo reguł i trudne wdrożenie','Brak opisu ról i odpowiedzialności','Zbyt duża władza kierowników','Niemożność zmiany struktury'],'Role są opisane dokładnie, a strukturę zmienia się często. Kłopotem jest nauka systemu.'],
['Które zdanie o holakracji jest prawdziwe?',['Ma jasną strukturę, ale nie ma tradycyjnych szefów','Nie ma w niej żadnych zasad ani podziału obowiązków','Każda decyzja wymaga zgody wszystkich pracowników','Pracownik może mieć tylko jedno stałe stanowisko'],'Propozycję zatrzymuje dopiero uzasadniony sprzeciw. Role są jasno opisane.']
]},
{id:'design',nr:21,n:'Design thinking',o:'Pięć etapów, od empatii do testów',
z:'zakres tematyczny z zajęć i ogólna wiedza. Brak slajdów',
m:`<p>Design thinking to metoda tworzenia rozwiązań, która zaczyna od potrzeb człowieka. Rozwinęły ją firma IDEO (David Kelley, Tim Brown) i Uniwersytet Stanforda (d.school).</p>
<h3>Założenia</h3><ul><li>w centrum jest użytkownik</li><li>zespół łączy różne specjalizacje</li><li>najpierw rozumiesz problem, potem szukasz rozwiązań</li><li>szybko budujesz tanie prototypy i uczysz się na błędach</li><li>proces jest iteracyjny, można wracać do wcześniejszych etapów</li></ul>
<h3>Etapy</h3>
<table><tr><th>Etap</th><th>Co robisz</th><th>Narzędzia</th></tr>
<tr><td><b>1. Empatyzacja</b></td><td>poznajesz użytkownika</td><td>wywiad, obserwacja, mapa empatii</td></tr>
<tr><td><b>2. Definiowanie problemu</b></td><td>nazywasz właściwy problem</td><td>persona, pytanie „Jak moglibyśmy…?”</td></tr>
<tr><td><b>3. Generowanie pomysłów</b></td><td>tworzysz dużo pomysłów bez oceniania</td><td>burza mózgów, mapa myśli</td></tr>
<tr><td><b>4. Prototypowanie</b></td><td>budujesz prosty model</td><td>makieta z papieru, szkic ekranu, storyboard</td></tr>
<tr><td><b>5. Testowanie</b></td><td>sprawdzasz z użytkownikami</td><td>testy użyteczności, rozmowa</td></tr></table>
<h3>Dobre rozwiązanie</h3><p>Spełnia trzy warunki: ludzie go chcą (desirability), da się je zrobić (feasibility), opłaca się (viability).</p>
<h3>Przykład</h3><p>Szpital chce skrócić kolejki. Zespół rozmawia z pacjentami i odkrywa, że najbardziej męczy ich brak informacji. Powstaje prosty ekran z kolejnością, najpierw jako papierowa makieta.</p>
<h3>Zalety i wady</h3><p>Trafia w prawdziwe potrzeby i zmniejsza ryzyko drogiej pomyłki. Zajmuje czas, a przy prostych, znanych problemach jest zbędny.</p>
<p class="pul">Pułapka: definiowanie problemu jest po empatyzacji, a przed pomysłami. Design thinking szuka rozwiązania dla potrzeby, Lean Startup sprawdza, czy pomysł na biznes działa.</p>`,
q:[
['Jaka jest kolejność etapów Design thinking?',['Empatyzacja, definiowanie, pomysły, prototyp, testy','Definiowanie, empatyzacja, prototyp, pomysły, testy','Pomysły, prototyp, testy, empatyzacja, definiowanie','Empatyzacja, pomysły, definiowanie, testy, prototyp'],'Najpierw poznajesz człowieka, potem nazywasz problem i dopiero szukasz rozwiązań.'],
['Co jest w centrum Design thinking?',['Potrzeby użytkownika','Koszty produkcji','Działania konkurencji','Hierarchia w firmie'],'Koszty i technologia też się liczą, ale punktem wyjścia jest człowiek.'],
['Zespół spędza dzień w przychodni, obserwuje pacjentów i z nimi rozmawia. Który to etap?',['Empatyzacja','Testowanie','Prototypowanie','Generowanie pomysłów'],'Obserwacja i wywiady służą poznaniu użytkownika.'],
['Zespół buduje aplikację z kartek papieru, żeby pokazać ją użytkownikom. Który to etap?',['Prototypowanie','Definiowanie problemu','Empatyzacja','Wdrożenie'],'Prototyp ma być tani i szybki, żeby łatwo go zmienić.'],
['Jaka zasada obowiązuje podczas generowania pomysłów?',['Najpierw dużo pomysłów, ocena później','Każdy pomysł od razu ocenia kierownik','Zgłasza się tylko pomysły tanie i pewne','Pomysły zgłaszają tylko projektanci'],'Krytyka na starcie blokuje nietypowe pomysły.'],
['Test pokazał, że zespół źle zrozumiał problem użytkowników. Co dalej?',['Wrócić do wcześniejszego etapu','Zakończyć projekt jako porażkę','Wdrożyć produkt mimo wyników','Zmienić grupę testową na przychylną'],'Proces jest iteracyjny, więc powroty są normalne.'],
['Jakie trzy warunki spełnia dobre rozwiązanie?',['Jest pożądane, wykonalne i opłacalne','Jest tanie, szybkie i powtarzalne','Jest rzadkie, cenne i trudne do kopiowania','Jest mierzalne, realne i określone w czasie'],'Trzecia odpowiedź przypomina zasoby VRIN, a czwarta cele SMART.'],
['Które pytanie pasuje do etapu definiowania problemu?',['Jak moglibyśmy ułatwić seniorom zakupy online?','Ile kosztuje serwer dla naszej aplikacji?','Kto w zespole przygotuje prototyp do piątku?','Czy użytkownik znalazł przycisk płatności?'],'Pytanie „Jak moglibyśmy…?” nazywa potrzebę i zostawia miejsce na różne pomysły.'],
['Dlaczego zespół Design thinking łączy różne specjalizacje?',['Daje to więcej spojrzeń na ten sam problem','Zmniejsza to potrzebę rozmów z użytkownikami','Pozwala to pominąć etap testowania','Ułatwia to utrzymanie hierarchii'],'Inżynier, sprzedawca i psycholog zauważą co innego.']
]},
{id:'gamifikacja',nr:22,n:'Gamifikacja',o:'Mechanizmy z gier a motywacja',
z:'Latusek, rozdział o grach w organizacji (krótki opis); reszta z ogólnej wiedzy',
m:`<p>Gamifikacja (grywalizacja) to użycie elementów z gier w sytuacjach, które grami nie są: w pracy, nauce, sprzedaży. Ma zwiększyć zaangażowanie i motywację.</p>
<h3>Mechanizmy i ich działanie</h3>
<table><tr><th>Mechanizm</th><th>Jak wpływa na ludzi</th></tr>
<tr><td><b>Punkty</b></td><td>dają natychmiastową informację zwrotną</td></tr>
<tr><td><b>Odznaki</b></td><td>pokazują osiągnięcia, dają uznanie</td></tr>
<tr><td><b>Rankingi</b></td><td>budzą rywalizację</td></tr>
<tr><td><b>Poziomy, pasek postępu</b></td><td>pokazują rozwój i bliskość celu</td></tr>
<tr><td><b>Wyzwania, misje</b></td><td>dają jasny cel</td></tr>
<tr><td><b>Zadania zespołowe</b></td><td>budują więzi i współpracę</td></tr>
<tr><td><b>Serie (streak)</b></td><td>utrwalają nawyk</td></tr></table>
<h3>Dlaczego działa</h3><p>Teoria autodeterminacji (Deci i Ryan) wskazuje trzy potrzeby: <b>autonomię</b> (mam wybór), <b>kompetencję</b> (widzę postęp) i <b>więzi</b> (robię to z innymi). Dobra gamifikacja wspiera wszystkie trzy.</p>
<ul><li><b>Motywacja zewnętrzna:</b> nagroda, punkty, premia</li><li><b>Motywacja wewnętrzna:</b> ciekawość, satysfakcja, sens</li></ul>
<h3>Przykłady</h3><p>Duolingo (serie i ligi), programy lojalnościowe z poziomami, szkolenie BHP z misjami, ranking działu sprzedaży.</p>
<h3>Ryzyka</h3><ul><li>po odebraniu nagród motywacja spada</li><li>ranking zniechęca osoby z dołu listy</li><li>ludzie grają pod punkty, a gubią cel</li><li>poczucie kontroli i manipulacji</li></ul>
<p class="pul">Pułapka: gra szkoleniowa to pełna gra. Gamifikacja dodaje tylko wybrane elementy gry do zwykłej czynności. Same punkty działają głównie na motywację zewnętrzną.</p>`,
q:[
['Czym jest gamifikacja?',['Użyciem elementów gier poza grami','Tworzeniem gier komputerowych na sprzedaż','Organizowaniem turniejów po godzinach pracy','Badaniem uzależnienia pracowników od gier'],'Elementy takie jak punkty czy poziomy trafiają do zwykłej pracy, nauki lub zakupów.'],
['Aplikacja do nauki języka pokazuje, że uczysz się 30 dni z rzędu. Jak to wpływa na użytkownika?',['Utrwala nawyk codziennej nauki','Zmniejsza jego poczucie postępu','Zastępuje mu informację zwrotną','Ogranicza mu dostęp do lekcji'],'Seria zachęca do powrotu, bo szkoda ją przerwać.'],
['Które potrzeby wskazuje teoria autodeterminacji?',['Autonomia, kompetencja, więzi','Pieniądze, władza, prestiż','Bezpieczeństwo, sen, jedzenie','Rywalizacja, wygrana, nagroda'],'Autorami teorii są Deci i Ryan.'],
['Firma wprowadziła ranking sprzedawców. Najlepsi pracują więcej, a osoby z końca listy przestały się starać. Co to pokazuje?',['Ranking może zniechęcać słabszych','Ranking zawsze motywuje wszystkich','Gamifikacja działa tylko na klientów','Pracownicy nie rozumieją punktów'],'Można dodać cele zespołowe albo porównywać pracownika z jego własnym wynikiem.'],
['Pasek postępu przy uzupełnianiu profilu działa głównie na:',['poczucie kompetencji i bliskości celu','potrzebę rywalizacji z innymi osobami','potrzebę bezpieczeństwa finansowego','lęk przed utratą stanowiska w firmie'],'Widoczny postęp zachęca do dokończenia zadania.'],
['Co może się stać, gdy firma opiera motywację tylko na punktach i nagrodach?',['Zaangażowanie spadnie po ich odebraniu','Wzrośnie trwała ciekawość pracą','Pracownicy przestaną widzieć swoje wyniki','Zniknie potrzeba jasnych celów'],'Motywacja zewnętrzna znika razem z nagrodą i może osłabić wewnętrzną.'],
['Który przykład jest gamifikacją?',['Odznaki za ukończone moduły szkolenia','Konsola do gier w pokoju socjalnym','Premia wypłacana raz w roku','Studio, które produkuje gry mobilne'],'Element gry został dodany do zwykłej czynności, czyli szkolenia.'],
['Jak najlepiej wzmocnić potrzebę więzi?',['Dać zespołowi wspólne wyzwanie','Dać każdemu wybór koloru awatara','Pokazać ranking indywidualny','Skrócić czas na wykonanie zadania'],'Wspólny cel buduje współpracę. Wybór wspiera autonomię.']
]},
{id:'canvas',nr:23,n:'Business Model Canvas',o:'Dziewięć pól, które opisują firmę',
z:'Klincewicz, rozdz. 20 (tabela elementów modelu biznesu); przykład własny',
m:`<p>Business Model Canvas to szablon, który na jednej stronie pokazuje, jak firma tworzy wartość, dostarcza ją i na niej zarabia. Autorzy: Alexander Osterwalder i Yves Pigneur. Ma dziewięć pól w czterech obszarach.</p>
<table><tr><th>Pole</th><th>Czego się dowiadujesz</th><th>Przykład: Netflix</th></tr>
<tr><td colspan="2"><b>Oferta</b></td><td></td></tr>
<tr><td>Propozycja wartości</td><td>jaki problem firma rozwiązuje</td><td>filmy i seriale na żądanie</td></tr>
<tr><td colspan="2"><b>Klienci</b></td><td></td></tr>
<tr><td>Segmenty klientów</td><td>dla kogo działa</td><td>domownicy z internetem</td></tr>
<tr><td>Kanały</td><td>jak dociera do klienta</td><td>aplikacja, strona</td></tr>
<tr><td>Relacje z klientami</td><td>jak pozyskuje i utrzymuje klienta</td><td>samoobsługa, rekomendacje</td></tr>
<tr><td colspan="2"><b>Infrastruktura</b></td><td></td></tr>
<tr><td>Kluczowe zasoby</td><td>co musi mieć</td><td>treści, algorytm, marka</td></tr>
<tr><td>Kluczowe działania</td><td>co musi robić</td><td>produkcja i zakup treści</td></tr>
<tr><td>Kluczowi partnerzy</td><td>kto jej pomaga</td><td>studia filmowe</td></tr>
<tr><td colspan="2"><b>Finanse</b></td><td></td></tr>
<tr><td>Strumienie przychodów</td><td>za co płacą klienci</td><td>abonament</td></tr>
<tr><td>Struktura kosztów</td><td>na co idą pieniądze</td><td>treści, technologia</td></tr></table>
<h3>Układ</h3><p>Prawa strona dotyczy klientów i przychodów. Lewa dotyczy zaplecza i kosztów. W środku stoi propozycja wartości.</p>
<h3>Po co</h3><p>Do opisania nowej firmy, porównania z konkurencją i sprawdzenia, czy pola do siebie pasują.</p>
<h3>Zalety i wady</h3><p>Jest krótki i czytelny. Pomija konkurencję i otoczenie, a wpisy bywają tylko założeniami.</p>
<p class="pul">Pułapka: kanały mówią, jak firma dociera do klienta. Relacje mówią, jak go traktuje i utrzymuje. Zasób to coś, co firma ma. Działanie to coś, co robi.</p>`,
q:[
['Ile pól ma Business Model Canvas?',['Dziewięć','Cztery','Pięć','Dwanaście'],'Dziewięć pól tworzy cztery obszary: ofertę, klientów, infrastrukturę i finanse.'],
['Co opisuje propozycja wartości?',['Jaki problem klienta rozwiązuje firma','Ile firma jest warta na giełdzie','Jakie wartości etyczne ma zarząd','Ile klient płaci za abonament'],'To zestaw produktów i usług, które dają wartość wybranemu segmentowi.'],
['Kto stworzył Business Model Canvas?',['Osterwalder i Pigneur','Kaplan i Norton','Burrell i Morgan','Deci i Ryan'],'Kaplan i Norton to BSC, Burrell i Morgan paradygmaty, Deci i Ryan teoria autodeterminacji.'],
['Piekarnia sprzedaje przez własny sklep i aplikację z dostawą. Które pole to opisuje?',['Kanały','Kluczowe zasoby','Relacje z klientami','Segmenty klientów'],'Kanały pokazują, jak oferta dociera do klienta.'],
['Firma ma opatentowaną technologię. Do którego pola ją wpiszesz?',['Kluczowe zasoby','Kluczowe działania','Kluczowi partnerzy','Strumienie przychodów'],'Patent firma posiada, więc jest zasobem. Działaniem byłyby na przykład badania.'],
['Z którego pola dowiesz się, za co klienci płacą firmie?',['Strumienie przychodów','Struktura kosztów','Kluczowe działania','Relacje z klientami'],'Na przykład abonament, prowizja, opłata za sztukę.'],
['Program lojalnościowy i osobisty opiekun klienta należą do pola:',['relacje z klientami','kluczowi partnerzy','segmenty klientów','kluczowe zasoby'],'To pole opisuje, jak firma pozyskuje i utrzymuje klientów.'],
['Czego Business Model Canvas nie pokazuje wprost?',['Działań konkurencji','Grup klientów','Najważniejszych partnerów','Głównych kosztów'],'Konkurencję i otoczenie trzeba zbadać osobno, na przykład modelem pięciu sił Portera.'],
['Restauracja wpisała drogie dania premium, a jako segment studentów z małym budżetem. Co pokazuje analiza?',['Oferta nie pasuje do segmentu','Kanały są źle dobrane','Brakuje kluczowych partnerów','Koszty są wyższe od przychodów'],'Szablon pomaga zauważyć, że pola do siebie nie pasują.']
]},
{id:'leanstartup',nr:24,n:'Lean Startup',o:'Buduj, mierz, ucz się. MVP i pivot',
z:'zakres tematyczny z zajęć i ogólna wiedza (Eric Ries). Brak slajdów',
m:`<p>Lean Startup to metoda rozwijania nowych produktów przy dużej niepewności. Opisał ją Eric Ries (2011). Zamiast długo budować gotowy produkt, firma szybko sprawdza swoje założenia na prawdziwych klientach. Nazwa nawiązuje do lean, czyli usuwania marnotrawstwa.</p>
<h3>Pętla</h3>
<table><tr><th>Krok</th><th>Co robisz</th><th>Przykład: catering dla studentów</th></tr>
<tr><td><b>Buduj</b></td><td>zamieniasz pomysł w MVP</td><td>prosty formularz zamówień</td></tr>
<tr><td><b>Mierz</b></td><td>zbierasz dane o zachowaniu klientów</td><td>ile osób zamówiło i wróciło</td></tr>
<tr><td><b>Ucz się</b></td><td>sprawdzasz hipotezę i decydujesz</td><td>wracają tylko po śniadania</td></tr></table>
<p>Potem zaczynasz kolejną pętlę. Liczy się jej szybkość.</p>
<h3>Pojęcia</h3><ul><li><b>MVP</b> (Minimum Viable Product): najprostsza wersja produktu, która pozwala sprawdzić założenie</li><li><b>Pivot:</b> zmiana kierunku na podstawie danych, na przykład inny segment lub inna funkcja</li><li><b>Wytrwanie</b> (persevere): kontynuacja, gdy dane potwierdzają założenie</li><li><b>Potwierdzone uczenie się</b> (validated learning): wiedza oparta na danych od klientów</li><li><b>Metryki próżności:</b> ładne liczby, które nie pomagają w decyzji, na przykład liczba odsłon</li></ul>
<h3>Jak wspiera innowacje</h3><ul><li>zmniejsza ryzyko, bo błąd wychodzi wcześnie i tanio</li><li>oszczędza czas i pieniądze</li><li>opiera decyzje na faktach</li><li>dopasowuje produkt do potrzeb rynku</li></ul>
<h3>Przykład</h3><p>Dropbox pokazał krótki film o działaniu usługi, zanim produkt był gotowy. Lista chętnych szybko urosła, więc założenie się potwierdziło.</p>
<h3>Ograniczenia</h3><p>Trudno stosować ją tam, gdzie niegotowy produkt jest niebezpieczny, na przykład przy lekach. Zbyt słabe MVP może zniechęcić klientów.</p>
<p class="pul">Pułapka: MVP musi działać na tyle, żeby coś sprawdzić. Prototyp w Design thinking bada rozwiązanie, MVP bada, czy klienci naprawdę tego chcą. PDCA poprawia istniejący proces, a pętla Lean Startup testuje nowy pomysł.</p>`,
q:[
['Jaka jest kolejność w pętli Lean Startup?',['Buduj, mierz, ucz się','Mierz, buduj, sprzedawaj','Planuj, wykonaj, sprawdź','Ucz się, sprzedawaj, buduj'],'Build, Measure, Learn. Planuj, wykonaj, sprawdź to początek PDCA.'],
['Czym jest MVP?',['Najprostszą wersją do sprawdzenia założenia','Najlepszą wersją produktu w ofercie firmy','Planem marketingowym na pierwszy rok','Nagrodą dla najlepszego pracownika'],'Minimum Viable Product ma dać jak najwięcej wiedzy przy małym koszcie.'],
['Aplikacja dla biegaczy ma mało użytkowników, ale dane pokazują, że chętnie używają jej osoby na rehabilitacji. Firma zmienia grupę docelową. Co to jest?',['Pivot','MVP','Pełzanie zakresu','Benchmarking'],'Zmiana kierunku oparta na danych od klientów to pivot.'],
['Kto opisał metodę Lean Startup?',['Eric Ries','Tim Brown','Mikel Harry','Dave Gray'],'Brown kojarzy się z Design thinking, Harry z Six Sigma, Gray z mapą empatii.'],
['Startup chwali się liczbą odsłon strony, choć nikt nic nie kupuje. Czym jest ta liczba?',['Metryką próżności','Potwierdzonym uczeniem się','Kluczowym zasobem','Kamieniem milowym'],'Ładna liczba nie mówi, czy klienci chcą płacić.'],
['Jak pętla Lean Startup zmniejsza ryzyko innowacji?',['Pozwala wcześnie i tanio wykryć błędne założenia','Gwarantuje sukces każdego nowego produktu','Usuwa potrzebę kontaktu z klientami','Wymaga pełnego planu na kilka lat naprzód'],'Firma dowiaduje się o pomyłce, zanim wyda większość pieniędzy.'],
['Założyciele chcą sprawdzić, czy ludzie zamówią zdrowe lunche do biura. Co jest najlepszym MVP?',['Prosta strona z zamówieniami w jednym biurowcu','Własna kuchnia i flota aut w całym kraju','Ankieta wśród rodziny i znajomych','Biznesplan z prognozą na pięć lat'],'Prawdziwe zamówienia pokazują zachowanie klientów. Ankieta wśród znajomych zbiera uprzejme opinie.'],
['Dane potwierdziły założenie startupu. Co powinien zrobić?',['Kontynuować i zacząć kolejną pętlę','Wykonać pivot do innej branży','Zakończyć zbieranie danych','Wrócić do pierwszej wersji pomysłu'],'To wytrwanie (persevere). Kolejna pętla sprawdza następne założenie.'],
['Gdzie Lean Startup sprawdzi się najlepiej?',['Przy nowym produkcie i niepewnym popycie','Przy powtarzalnej produkcji znanego wyrobu','Przy budowie mostu według gotowego projektu','Przy rocznym rozliczeniu podatkowym'],'Metoda służy do uczenia się w warunkach dużej niepewności.']
]},
{id:'klasyka',nr:0,n:'Klasyka i ludzie',o:'Taylor, Mayo, McGregor, Maslow. Dodatek z wykładu 1',
m:`<p>Tego tematu nie ma na głównej liście 25 zagadnień. Pierwszy wykład wymienia jednak jako zagadnienia do egzaminu teorię McGregora, chronometraż i piramidę Maslowa.</p>
<h3>Trzy okresy</h3><table><tr><th></th><th>Człowiek</th><th>Otoczenie</th></tr><tr><td><b>Klasyczne</b> (1900–1930)</td><td>homo economicus, motywują go pieniądze</td><td>system zamknięty</td></tr><tr><td><b>Neoklasyczne</b> (1930–1950)</td><td>istota społeczna, liczą się relacje</td><td>zamknięty lub częściowo otwarty</td></tr><tr><td><b>Współczesne</b> (od lat 50.)</td><td>najważniejszy, autonomiczny zasób</td><td>system otwarty</td></tr></table>
<h3>Nazwiska</h3><ul><li><b>Taylor:</b> naukowe zarządzanie, jedna najlepsza metoda pracy</li><li><b>Gilbrethowie:</b> badanie ruchów roboczych</li><li><b>Emerson:</b> 12 zasad efektywności</li><li><b>Fayol:</b> 14 zasad i 5 funkcji: przewidywanie, organizowanie, rozkazywanie, koordynowanie, kontrolowanie</li><li><b>Weber:</b> idealny model biurokracji i trzy typy władzy: charyzmatyczna, tradycyjna, racjonalna (legalna)</li><li><b>Mayo:</b> badania w Hawthorne (wykład: 1924–1933, podręcznik: 1924–1932)</li></ul>
<h3>Biurokracja Webera</h3><p>Hierarchia, podział pracy, pisemne procedury, dobór i awans według kwalifikacji, z góry ustalone płace. Do tego <b>bezosobowość</b>: urzędnik traktuje każdego według przepisów, bez sympatii i znajomości.</p>
<h3>Chronometraż</h3><p>Pomiar czasu poszczególnych czynności roboczych. Służył do ustalania norm i usuwania zbędnych ruchów.</p>
<h3>Efekt Hawthorne</h3><p>Ludzie zmieniają zachowanie, bo wiedzą, że są obserwowani lub wyróżnieni. Podręcznik Czerskiej ujmuje to inaczej: wydajność rośnie, gdy zaspokaja się potrzeby społeczne pracownika. Wniosek z badań jest ten sam: liczą się relacje i uwaga, nie tylko pieniądze i warunki pracy.</p>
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
['Urzędniczka załatwia sprawę kuzyna w zwykłej kolejce, według tych samych przepisów. Którą cechę biurokracji to pokazuje?',['Bezosobowość','Hierarchię','Specjalizację','Pisemność'],'Relacje osobiste nie wpływają na decyzję.'],
['Jak człowieka widziały teorie klasyczne?',['Jako istotę racjonalną, motywowaną pieniędzmi','Jako istotę społeczną, która szuka akceptacji','Jako autonomiczny i twórczy zasób','Jako osobę kierowaną przez nieświadome lęki'],'To homo economicus. Istota społeczna pojawia się w teoriach neoklasycznych.']
]}
],
// Zagadnienia z listy, do których nie ma jeszcze slajdów
BRAKI:[]
};
// Z poprzednich lat (d:1). Nie ma tego na tegorocznej liście 25 zagadnień i nie wchodzi do próbnego testu.
window.WSP.TEMATY.push(
{id:'d_lean',d:1,nr:101,n:'Lean management',o:'Muda, just-in-time, 5S, TPM',z:'notatki z poprzednich lat; filary TPM i opis SMED uzupełnione ogólną wiedzą',
m:`<p>Lean wyrósł z systemu produkcyjnego Toyoty. Cel: <b>jak największa wartość dla klienta przy jak najmniejszym marnotrawstwie</b>.</p>
<h3>Muda, czyli marnotrawstwo</h3><p>Każda czynność, która zużywa zasoby, a klient nie chce za nią płacić. Siedem rodzajów:</p>
<ol><li>nadprodukcja</li><li>oczekiwanie</li><li>zbędny transport</li><li>nadmierne przetwarzanie</li><li>zapasy</li><li>zbędny ruch</li><li>błędy</li></ol>
<h3>Narzędzia</h3><ul><li><b>Just-in-time (JIT):</b> części przychodzą wtedy, gdy są potrzebne, i w potrzebnej ilości.</li><li><b>Pull:</b> produkcję uruchamia zamówienie klienta.</li><li><b>Kanban:</b> karta lub sygnał, że trzeba uzupełnić zapas.</li><li><b>5S:</b> selekcja, systematyka, sprzątanie, standaryzacja, samodyscyplina. Porządek na stanowisku.</li><li><b>TPM:</b> wszyscy pracownicy dbają o maszyny, żeby nie było awarii. Ma 8 filarów, na przykład autonomiczną i planową konserwację.</li><li><b>SMED:</b> skracanie czasu przezbrojenia maszyny.</li><li><b>Mapowanie strumienia wartości (VSM):</b> rysujesz cały proces i szukasz strat.</li></ul>
<h3>Cechy firmy lean</h3><p>Płaska struktura, mała formalizacja, praca zespołowa i rotacja, stałe szkolenia, długa współpraca z niewieloma dostawcami.</p>
<h3>Zagrożenia</h3><p>Stres pracowników, powierzchowne zwolnienia, spadek jakości, zaniedbanie osób o niższych kwalifikacjach. JIT zatrzymuje produkcję, gdy zawiedzie dostawca.</p>
<p class="pul">Pułapka: zapasy w lean są marnotrawstwem, choć w tradycyjnej firmie uchodzą za zabezpieczenie.</p>`,
q:[
['Czym jest muda?',['Czynnością, która nie dodaje wartości dla klienta','Zespołem pracowników, który dba o jakość wyrobu','Kartą, która zamawia kolejną partię części','Standardem opisującym porządek na stanowisku'],'Muda zużywa zasoby, a klient nie chce za nią płacić.'],
['Części trafiają na linię godzinę przed montażem i nie ma magazynu. Jaka to zasada?',['Just-in-time','Benchmarking','Total Productive Maintenance','Reengineering'],'JIT to dostawa na czas i w potrzebnej ilości.'],
['Co należy do zasad 5S?',['Selekcja i standaryzacja','Sprzedaż i serwisowanie','Strategia i synergia','Segmentacja i skala'],'Pozostałe to systematyka, sprzątanie i samodyscyplina.'],
['Operator sam czyści i smaruje swoją maszynę, żeby zapobiec awarii. Które narzędzie to pokazuje?',['TPM','SMED','VSM','QFD'],'To autonomiczna konserwacja, jeden z filarów TPM.'],
['Fabryka skraca wymianę formy z dwóch godzin do dziewięciu minut. Co stosuje?',['SMED','TPM','Kanban','5S'],'SMED dotyczy przezbrojeń.'],
['Co znaczy system pull?',['Produkcję uruchamia zamówienie klienta','Produkcję uruchamia roczny plan firmy','Magazyn wypycha towar do sklepów','Dostawca sam ustala wielkość partii'],'Produkowanie według planu na zapas to system push.'],
['Co jest ryzykiem just-in-time?',['Opóźniona dostawa zatrzymuje produkcję','Magazyn zamraża zbyt dużo kapitału firmy','Produkty szybko tracą termin ważności','Pracownicy mają za dużo wolnego czasu'],'Bez zapasu nie ma bufora.']
]},
{id:'d_kaizen',d:1,nr:102,n:'Kaizen i koła jakości',o:'Małe kroki, PDCA i SDCA',z:'notatki z poprzednich lat; przykłady własne',
m:`<p>Kaizen to japońska filozofia <b>ciągłych, małych usprawnień</b>, w których biorą udział wszyscy pracownicy.</p>
<table><tr><th></th><th>Kaizen</th><th>Innowacja</th></tr><tr><td>Zmiana</td><td>małe kroki</td><td>skok</td></tr><tr><td>Koszt</td><td>niski</td><td>duża inwestycja</td></tr><tr><td>Kto</td><td>wszyscy</td><td>specjaliści</td></tr><tr><td>Ryzyko</td><td>małe</td><td>duże</td></tr></table>
<h3>Zasady</h3><ul><li>Liczy się proces, nie tylko wynik.</li><li>Jakość jest ważniejsza niż koszt i termin.</li><li>Decyzje opierasz na danych.</li><li><b>Kolejny proces jest klientem.</b> Dział obok traktujesz jak klienta.</li></ul>
<h3>PDCA i SDCA</h3><ul><li><b>PDCA</b> (planuj, rób, sprawdź, działaj) <b>poprawia</b> standard.</li><li><b>SDCA</b> (standaryzuj, rób, sprawdź, działaj) <b>utrwala</b> standard.</li></ul>
<h3>Koła jakości</h3><p>Małe grupy pracowników, które dobrowolnie i regularnie spotykają się, żeby rozwiązywać problemy z jakością w swojej pracy.</p>
<p class="pul">Pułapka: zakup nowej linii za miliony to innowacja, nawet jeśli poprawia jakość.</p>`,
q:[
['Która zmiana jest typowa dla kaizen?',['Pracownik przesuwa narzędzia bliżej stanowiska','Zarząd kupuje nową zautomatyzowaną linię','Firma projektuje cały proces od zera','Spółka przejmuje swojego konkurenta'],'Kaizen to tanie, małe usprawnienia robione przez wszystkich.'],
['Do czego służy cykl SDCA?',['Do utrwalenia osiągniętego standardu','Do radykalnej zmiany całego procesu','Do wyboru najlepszego dostawcy','Do porównania się z konkurencją'],'SDCA utrwala, PDCA poprawia.'],
['„Kolejny proces jest klientem”. Co to znaczy w praktyce?',['Oddajesz pracę bez błędów następnemu działowi','Każdy pracownik obsługuje klientów sklepu','Klient sam wykonuje część procesu w firmie','Proces zaczyna się dopiero po wpłacie klienta'],'To zasada klienta wewnętrznego.'],
['Czym są koła jakości?',['Dobrowolnymi grupami pracowników, które poprawiają jakość','Zewnętrznymi audytorami, którzy wydają certyfikaty jakości','Wykresami kołowymi, które pokazują rodzaje wad wyrobów','Zebraniami zarządu, na których ocenia się wyniki roczne'],'Grupa sama szuka rozwiązań problemów ze swojej pracy.'],
['Co w kaizen jest najważniejsze w triadzie jakość, koszt, dostawa?',['Jakość','Koszt','Dostawa','Wszystkie są równe'],'Niska cena nie pomoże, jeśli produkt jest zły.']
]},
{id:'d_reeng',d:1,nr:103,n:'Reengineering',o:'Proces projektowany od zera',z:'notatki z poprzednich lat; James Champy i przykład z ogólnej wiedzy',
m:`<p>Reengineering to <b>radykalne zaprojektowanie procesów od nowa</b>, żeby osiągnąć przełomową poprawę. Koncepcję rozwinęli Michael Hammer i James Champy.</p>
<h3>Założenia</h3><ul><li>Patrzysz na <b>procesy</b>, które idą w poprzek działów.</li><li>Zaczynasz od czystej kartki. Pytasz, czy dany krok jest w ogóle potrzebny.</li><li>Celem jest skok, na przykład skrócenie obsługi z 7 dni do 4 godzin.</li><li>Punktem odniesienia jest klient.</li></ul>
<h3>Cztery działania</h3><p>Wyeliminuj, uprość, zintegruj, zautomatyzuj.</p>
<h3>Kaizen a reengineering</h3><table><tr><th></th><th>Kaizen</th><th>Reengineering</th></tr><tr><td>Zmiana</td><td>ewolucja</td><td>rewolucja</td></tr><tr><td>Kierunek</td><td>oddolnie</td><td>odgórnie</td></tr><tr><td>Punkt startu</td><td>obecny proces</td><td>czysta kartka</td></tr></table>
<h3>Zagrożenia</h3><p>Wysoki koszt, opór ludzi, brak związku ze strategią, brak mierników. Zaraz po zmianie sprawność często spada. Notatki nazywają to „prawem dołka”.</p>
<p class="pul">Pułapka: wprowadzenie komputerów do starego, złego procesu to automatyzacja bałaganu. Reengineering najpierw zmienia proces.</p>`,
q:[
['Co wyróżnia reengineering?',['Radykalne projektowanie procesów od nowa','Stałe małe usprawnienia pracowników','Porównywanie się z liderem branży','Przekazywanie zadań firmom zewnętrznym'],'Małe kroki to kaizen, porównywanie to benchmarking, przekazywanie zadań to outsourcing.'],
['Na czym skupia się reengineering?',['Na procesach','Na działach','Na stanowiskach','Na produktach'],'Proces przechodzi przez wiele działów i kończy się u klienta.'],
['Co zwykle dzieje się tuż po dużej przebudowie procesów?',['Sprawność firmy przejściowo spada','Koszty firmy od razu maleją o połowę','Opór pracowników od razu znika','Strategia firmy przestaje być potrzebna'],'Ludzie dopiero uczą się nowego sposobu pracy.'],
['Bank skraca decyzję kredytową z tygodnia do kilku godzin, bo usuwa zbędne etapy i zastępuje pięć osób jednym opiekunem. Co zastosował?',['Reengineering','Kaizen','Outsourcing','Benchmarking'],'Proces ułożono od nowa, a zmiana jest skokowa.'],
['Czym różni się reengineering od kaizen?',['Zmiana jest skokowa i odgórna','Zmiana jest drobna i oddolna','Zmiana nie dotyczy klientów','Zmiana nie wymaga nakładów'],'Kaizen jest ewolucyjny i angażuje wszystkich.']
]},
{id:'d_outs',d:1,nr:104,n:'Outsourcing',o:'Rób albo kup, rodzaje i ryzyko',z:'notatki z poprzednich lat; przykłady własne',
m:`<p>Outsourcing to <b>stałe przekazanie zadań lub procesów firmie zewnętrznej</b>. Nazwa pochodzi od „outside resource using”.</p>
<h3>Skąd pomysł</h3><ul><li><b>Dylemat „make or buy”:</b> robić samemu czy kupić.</li><li><b>Efekt skali:</b> firma usługowa obsługuje wielu klientów, więc robi to taniej.</li><li><b>Kluczowe kompetencje</b> (Prahalad i Hamel): zostaw to, co daje ci przewagę. Oddaj resztę.</li></ul>
<h3>Rodzaje według miejsca</h3><ul><li><b>Onshore:</b> ten sam kraj.</li><li><b>Nearshore:</b> kraj w pobliżu.</li><li><b>Offshore:</b> daleki kraj, zwykle tańszy.</li></ul>
<p><b>Insourcing</b> to odwrotność: zadanie wraca do firmy.</p>
<h3>Korzyści</h3><p>Niższe koszty, dostęp do specjalistów, skupienie na głównej działalności, większa elastyczność.</p>
<h3>Ryzyko</h3><p>Utrata kontroli, wyciek wiedzy, uzależnienie od dostawcy, ukryte koszty, spadek jakości.</p>
<p class="pul">Pułapka: jednorazowe zlecenie to zwykły zakup usługi. Outsourcing jest stałą współpracą.</p>`,
q:[
['Czego firma nie powinna oddawać na zewnątrz?',['Kluczowych kompetencji','Sprzątania pomieszczeń','Obsługi księgowej','Ochrony budynku'],'Kluczowe kompetencje dają przewagę nad konkurencją.'],
['Polska firma przenosi obsługę klienta do Indii. Jaki to outsourcing?',['Offshore','Onshore','Nearshore','Insourcing'],'Offshore oznacza odległy kraj.'],
['Firma rozwiązuje umowę z agencją i tworzy własny dział marketingu. Co to jest?',['Insourcing','Outsourcing','Benchmarking','Nearshoring'],'Zadanie wraca do środka firmy.'],
['Dlaczego firma usługowa może zrobić to samo taniej?',['Ma efekt skali dzięki wielu klientom','Nie musi dbać o jakość swoich usług','Przejmuje kluczowe kompetencje klienta','Nie ponosi żadnych kosztów stałych'],'Koszty rozkładają się na wielu klientów.'],
['Co jest typowym ryzykiem outsourcingu?',['Uzależnienie od dostawcy','Rozrost własnych działów','Brak dostępu do specjalistów','Wzrost liczby szczebli zarządzania'],'Pozostałe odpowiedzi odwracają zalety outsourcingu.'],
['Na czym polega dylemat „make or buy”?',['Zrobić samemu czy zlecić na zewnątrz','Obniżyć cenę czy poprawić jakość','Kupić konkurenta czy z nim współpracować','Produkować na zapas czy na zamówienie'],'Porównujesz koszt i jakość obu rozwiązań.']
]},
{id:'d_bench',d:1,nr:105,n:'Benchmarking',o:'Uczenie się od najlepszych',z:'notatki z poprzednich lat; Xerox i przykłady z ogólnej wiedzy',
m:`<p>Benchmarking to <b>porównywanie własnych procesów z najlepszymi i twórcze przejmowanie ich praktyk</b>. Kojarzy się z firmą Xerox i Robertem Campem.</p>
<h3>Rodzaje</h3><table><tr><th>Rodzaj</th><th>Z kim się porównujesz</th><th>Przykład</th></tr><tr><td>Wewnętrzny</td><td>z innym działem lub oddziałem</td><td>sklep w Krakowie i w Gdańsku</td></tr><tr><td>Konkurencyjny</td><td>z bezpośrednim rywalem</td><td>dwie sieci drogerii</td></tr><tr><td>Funkcjonalny</td><td>z firmą spoza branży, ta sama funkcja</td><td>szpital uczy się rejestracji od hotelu</td></tr></table>
<h3>Etapy</h3><ol><li>Wybierz proces.</li><li>Wybierz wzorzec.</li><li>Zbierz dane.</li><li>Znajdź lukę i jej przyczynę.</li><li>Dostosuj praktykę do siebie i wdróż.</li></ol>
<h3>Co łatwe, co trudne</h3><p>Dane z własnej firmy zdobędziesz najłatwiej. Konkurent nie chce ich pokazać. Firma spoza branży podzieli się chętniej i często podsunie coś nowego.</p>
<p class="pul">Pułapka: benchmarking wymaga dostosowania. Ślepe kopiowanie pomija powód, dla którego dana praktyka działa.</p>`,
q:[
['Na czym polega benchmarking?',['Na uczeniu się od najlepszych i adaptacji ich praktyk','Na przekazaniu procesów wyspecjalizowanej firmie','Na zaprojektowaniu wszystkich procesów od zera','Na ustaleniu celów razem z podwładnymi'],'Porównanie jest początkiem, celem jest wdrożenie lepszej praktyki.'],
['Linia lotnicza uczy się szybkiej obsługi samolotu od mechaników Formuły 1. Jaki to benchmarking?',['Funkcjonalny','Wewnętrzny','Konkurencyjny','Finansowy'],'Inna branża, podobna funkcja.'],
['W którym benchmarkingu najtrudniej o dane?',['W konkurencyjnym','W wewnętrznym','W funkcjonalnym','We wszystkich tak samo'],'Rywal nie chce ujawniać swoich metod.'],
['Bank porównuje czas obsługi we własnych oddziałach. Jaki to benchmarking?',['Wewnętrzny','Konkurencyjny','Funkcjonalny','Zewnętrzny'],'Porównanie zostaje w jednej organizacji.'],
['Dlaczego samo skopiowanie praktyki lidera może nie zadziałać?',['Praktyka zależy od warunków danej firmy','Benchmarking zabrania wdrażania zmian','Lider zawsze ma gorsze procesy','Porównywać można tylko wyniki finansowe'],'Praktykę trzeba dostosować do siebie.']
]},
{id:'d_tbm',d:1,nr:106,n:'Czas i organizacja wirtualna',o:'TBM, firma bez biura',z:'lista zagadnień z poprzednich lat; opis i przykłady z ogólnej wiedzy',
m:`<h3>Time-based management (TBM)</h3><p>Zarządzanie oparte na czasie. <b>Czas jest źródłem przewagi</b>, tak samo jak koszt i jakość. Koncepcję rozwinęli George Stalk i Thomas Hout.</p>
<ul><li>Skracasz cały cykl: od pomysłu do sprzedaży i od zamówienia do dostawy.</li><li>Usuwasz czekanie między działami.</li><li>Pracujesz równolegle, a nie po kolei.</li></ul>
<p>Przykład: marka odzieżowa wprowadza nowy wzór do sklepów w kilka tygodni, a konkurent w kilka miesięcy.</p>
<p>Ryzyko: pośpiech obniża jakość i męczy ludzi.</p>
<h3>Organizacja wirtualna</h3><p>Sieć niezależnych firm lub osób, które <b>łączą się na czas konkretnego zadania</b> i współpracują przez internet. Dla klienta wyglądają jak jedna firma.</p>
<ul><li><b>Cechy:</b> tymczasowość, brak wspólnej siedziby, mała formalizacja, zaufanie.</li><li><b>Zalety:</b> niskie koszty stałe, szybkość, dostęp do specjalistów z całego świata.</li><li><b>Wady:</b> słaba więź, trudniejsza kontrola, ryzyko wycieku wiedzy, zależność od technologii.</li></ul>
<p class="pul">Pułapka: praca zdalna w zwykłej firmie nie czyni z niej organizacji wirtualnej. Tu partnerzy są niezależni i łączą się na czas zadania.</p>`,
q:[
['Co w TBM jest głównym źródłem przewagi?',['Czas','Cena','Marka','Lokalizacja'],'Wygrywa firma, która szybciej reaguje na klienta.'],
['Które działanie pasuje do TBM?',['Projekt i testy idą równolegle','Każdy dział czeka na poprzedni','Firma gromadzi duży zapas części','Zarząd dodaje kolejny etap kontroli'],'Praca równoległa skraca cały cykl.'],
['Co cechuje organizację wirtualną?',['Niezależni partnerzy łączą się na czas zadania','Jedna firma ma rozbudowaną hierarchię i siedzibę','Pracownicy etatowi wykonują stałe zadania w biurze','Firma prowadzi wyłącznie sprzedaż gier w sieci'],'Po zakończeniu zadania sieć może się rozwiązać.'],
['Co jest wadą organizacji wirtualnej?',['Słabsza więź i trudniejsza kontrola','Wysokie koszty utrzymania siedziby','Brak dostępu do specjalistów z zagranicy','Zbyt sztywna i trwała struktura'],'Partnerzy rzadko się widują i nie podlegają jednemu szefowi.'],
['Jakie ryzyko niesie zbyt mocne skracanie czasu?',['Spadek jakości i przemęczenie ludzi','Wzrost zapasów w magazynach firmy','Wydłużenie cyklu dostawy','Utrata efektu nowości'],'Szybkość opłaca się wtedy, gdy jakość zostaje.']
]},
{id:'d_jakosc',d:1,nr:107,n:'Jakość: Garvin, usługi, Juran, Crosby',o:'Po czym klient poznaje jakość',z:'lista zagadnień i notatki z poprzednich lat; wymiary Garvina i model SERVQUAL z ogólnej wiedzy',
m:`<h3>8 wymiarów jakości produktu (Garvin)</h3><ol><li>działanie (podstawowa funkcja)</li><li>cechy dodatkowe</li><li>niezawodność</li><li>zgodność ze specyfikacją</li><li>trwałość</li><li>łatwość serwisu</li><li>estetyka</li><li>postrzegana jakość (marka, opinia)</li></ol>
<h3>10 kryteriów jakości usług (Parasuraman, Zeithaml, Berry)</h3><p>Niezawodność, szybkość reakcji, kompetencje, dostępność, uprzejmość, komunikacja, wiarygodność, bezpieczeństwo, zrozumienie klienta, elementy materialne.</p>
<p>Później skrócili listę do pięciu w modelu <b>SERVQUAL</b>: elementy materialne, niezawodność, reakcja, pewność, empatia. Jakość usługi to różnica między tym, czego klient oczekiwał, a tym, co dostał.</p>
<h3>Trylogia Jurana</h3><ol><li><b>Planowanie</b> jakości</li><li><b>Kontrola</b> (sterowanie)</li><li><b>Doskonalenie</b></li></ol>
<h3>Crosby: zero defektów</h3><p>Praca ma być zrobiona dobrze za pierwszym razem. Standardem jest zero błędów, a systemem zapobieganie. „Jakość nic nie kosztuje”, bo drogie są braki i poprawki.</p>
<p class="pul">Pułapka: niezawodność mówi, jak rzadko produkt się psuje. Trwałość mówi, jak długo w ogóle posłuży.</p>`,
q:[
['Telefon działa 7 lat, zanim trzeba go wymienić. Który wymiar jakości Garvina to opisuje?',['Trwałość','Zgodność','Estetyka','Łatwość serwisu'],'Trwałość to długość życia produktu.'],
['Z czego składa się trylogia Jurana?',['Planowanie, kontrola, doskonalenie jakości','Wizja, misja i strategia jakości w firmie','Jakość, koszt i dostawa do klienta','Ludzie, maszyny i materiały w procesie'],'Trzy procesy zarządzania jakością.'],
['Kto głosił zasadę zero defektów?',['Crosby','Juran','Garvin','Taguchi'],'Crosby chciał, żeby praca była dobra za pierwszym razem.'],
['Recepcjonistka zna się na ofercie, ale odpisuje dopiero po trzech dniach. Które kryterium jakości usług zawodzi?',['Szybkość reakcji','Kompetencje','Elementy materialne','Bezpieczeństwo'],'Wiedzę ma, brakuje reakcji na czas.'],
['Jak SERVQUAL rozumie jakość usługi?',['Jako różnicę między oczekiwaniem a odczuciem','Jako liczbę wad na milion wykonanych usług','Jako zgodność usługi z przepisami prawa','Jako stosunek ceny usługi do kosztu firmy'],'Ta sama usługa może jednych zachwycić, a innych rozczarować.'],
['Co znaczy hasło Crosby’ego „jakość nic nie kosztuje”?',['Drogie są błędy, a zapobieganie się zwraca','Kontrolę jakości prowadzą wolontariusze','Klient dostaje poprawki bez dopłaty','Dobry produkt można sprzedać bez marży'],'Koszt braków i poprawek jest wyższy niż koszt zapobiegania.']
]},
{id:'d_deming',d:1,nr:108,n:'14 zasad Deminga',o:'Co ma zrobić kierownictwo',z:'lista zagadnień z poprzednich lat; brzmienie zasad z ogólnej wiedzy, bo notatki je przekręcają',
m:`<p>Zasady są skierowane do <b>kierownictwa</b>. Według Deminga większość błędów wynika z systemu, a nie z lenistwa ludzi.</p>
<h3>Cel i filozofia</h3><ul><li>1. Stały cel: ciągłe doskonalenie.</li><li>2. Przyjmij nową filozofię.</li><li>14. Włącz do zmiany wszystkich.</li></ul>
<h3>Proces</h3><ul><li>3. Nie polegaj na masowej kontroli. Buduj jakość w procesie.</li><li>4. Nie wybieraj dostawcy tylko po cenie.</li><li>5. Stale ulepszaj system.</li></ul>
<h3>Ludzie</h3><ul><li>6. Szkol w miejscu pracy.</li><li>7. Wprowadź przywództwo.</li><li>8. Usuń strach.</li><li>9. Znieś bariery między działami.</li><li>13. Wspieraj naukę i rozwój.</li></ul>
<h3>Czego nie robić</h3><ul><li>10. Bez haseł i napomnień.</li><li>11. Bez ilościowych norm.</li><li>12. Usuń to, co odbiera ludziom dumę z pracy, na przykład roczne rankingi.</li></ul>
<p class="pul">Pułapka: Deming krytykował sztywne normy i cele liczbowe. To spór z zarządzaniem przez cele.</p>`,
q:[
['Do kogo Deming kieruje 14 zasad?',['Do kierownictwa','Do klientów','Do kontrolerów jakości','Do dostawców'],'To kierownictwo tworzy system, w którym pracują ludzie.'],
['Co Deming radzi w sprawie masowej kontroli?',['Budować jakość w procesie zamiast na niej polegać','Podwoić liczbę kontrolerów na końcu linii','Kontrolować każdy wyrób przed wysyłką do klienta','Przenieść całą kontrolę do firmy zewnętrznej'],'Kontrola na końcu wykrywa wadę, ale jej nie zapobiega.'],
['Które działanie jest sprzeczne z zasadami Deminga?',['Plakat „Zero błędów!” w hali','Szkolenie w miejscu pracy','Współpraca między działami','Rozmowa o błędach bez kar'],'Deming odrzucał hasła i napomnienia, bo nie zmieniają systemu.'],
['Jak według Deminga wybierać dostawcę?',['Nie tylko według ceny','Zawsze najtańszego','Co miesiąc innego','Przez losowanie'],'Najtańszy materiał może podnieść koszt całkowity.'],
['Dlaczego Deming chciał usunąć strach z firmy?',['Przestraszeni ludzie ukrywają problemy','Strach podnosi koszty zatrudnienia','Strach wydłuża czas szkolenia ludzi','Przestraszeni ludzie zmieniają dostawców'],'Bez informacji o problemach nie da się poprawić procesu.']
]},
{id:'d_qfd',d:1,nr:109,n:'QFD, diagram drzewa, ISO',o:'Od głosu klienta do cech produktu',z:'lista zagadnień z poprzednich lat; opis z ogólnej wiedzy',
m:`<h3>QFD i Dom Jakości</h3><p>QFD (Quality Function Deployment) <b>tłumaczy potrzeby klienta na parametry techniczne</b>. Opracował je Yoji Akao w Japonii. Główna tabela ma kształt domu, stąd nazwa.</p>
<ul><li><b>Lewa ściana:</b> czego chce klient (CO).</li><li><b>Sufit:</b> cechy techniczne (JAK).</li><li><b>Środek:</b> siła związku między nimi.</li><li><b>Dach:</b> które cechy techniczne się wspierają, a które przeszkadzają sobie.</li><li><b>Prawa ściana:</b> porównanie z konkurencją.</li><li><b>Fundament:</b> wartości docelowe.</li></ul>
<p>Przykład: klient mówi „laptop ma być lekki”. Inżynier zapisuje „masa do 1,2 kg”.</p>
<h3>Diagram drzewa</h3><p>Rozkłada cel na coraz mniejsze kroki. Od „krótsza kolejka” do „dwa okienka od 8:00”. Pokazuje, <b>jak</b> dojść do celu.</p>
<h3>ISO 9001</h3><p>Norma z <b>wymaganiami dla systemu zarządzania jakością</b>. Certyfikat wydaje niezależna jednostka. ISO 9000 zawiera pojęcia i zasady.</p>
<p>Zasady: orientacja na klienta, przywództwo, zaangażowanie ludzi, podejście procesowe, doskonalenie, decyzje na podstawie dowodów, zarządzanie relacjami.</p>
<p class="pul">Pułapka: certyfikat ISO 9001 potwierdza, że firma ma uporządkowany system. Nie ocenia, czy konkretny produkt jest dobry.</p>`,
q:[
['Do czego służy QFD?',['Do przełożenia potrzeb klienta na cechy techniczne','Do wykrycia przyczyn wady na gotowym wyrobie','Do ustalenia kolejności zadań w projekcie','Do policzenia wad na milion możliwości'],'Przyczyny wad pokazuje diagram Ishikawy, a wady na milion to DPMO.'],
['Co pokazuje dach Domu Jakości?',['Powiązania między cechami technicznymi','Listę potrzeb zgłoszonych przez klientów','Porównanie firmy z jej konkurentami','Docelowe wartości parametrów produktu'],'Na przykład większa bateria podnosi masę laptopa.'],
['Co potwierdza certyfikat ISO 9001?',['Że firma ma działający system zarządzania jakością','Że każdy produkt firmy jest wolny od wad','Że firma jest liderem jakości w swojej branży','Że produkty firmy są najtańsze na rynku'],'Norma dotyczy systemu, nie pojedynczego wyrobu.'],
['Rozpisujesz cel „mniej reklamacji” na coraz mniejsze działania. Jakiego narzędzia używasz?',['Diagramu drzewa','Diagramu Pareto','Wykresu Gantta','Karty kontrolnej'],'Drzewo prowadzi od celu do konkretnych kroków.'],
['Klient mówi: „ma się szybko ładować”. Co wpiszesz jako cechę techniczną w QFD?',['Pełne ładowanie do 45 minut','Zadowolenie klientów z ładowania','Ładny wygląd ładowarki','Duża liczba dobrych opinii'],'Cecha techniczna musi być mierzalna.']
]},
{id:'d_zmiana',d:1,nr:110,n:'Zarządzanie zmianą',o:'Zmiana reaktywna i proaktywna, opór',z:'lista zagadnień z poprzednich lat; model Lewina i przykłady z ogólnej wiedzy',
m:`<h3>Dwa podejścia</h3><table><tr><th></th><th>Reaktywna</th><th>Proaktywna</th></tr><tr><td>Kiedy</td><td>po zdarzeniu</td><td>zanim coś się stanie</td></tr><tr><td>Powód</td><td>przymus, kryzys</td><td>przewidywanie</td></tr><tr><td>Przykład</td><td>sklep otwiera sprzedaż online, bo klienci odeszli</td><td>sklep otwiera ją, gdy trend dopiero rośnie</td></tr></table>
<h3>Trzy kroki Lewina</h3><ol><li><b>Rozmrożenie:</b> ludzie rozumieją, że zmiana jest potrzebna.</li><li><b>Zmiana:</b> wprowadzasz nowe zasady.</li><li><b>Zamrożenie:</b> nowe staje się normą.</li></ol>
<h3>Skąd opór</h3><ul><li>strach przed utratą pracy lub pozycji</li><li>brak informacji</li><li>przyzwyczajenie</li><li>brak zaufania do szefów</li></ul>
<h3>Co pomaga</h3><p>Wczesna rozmowa, udział ludzi w decyzjach, szkolenie, szybkie małe sukcesy.</p>
<p class="pul">Pułapka: pominięcie ostatniego kroku sprawia, że ludzie wracają do starych nawyków.</p>`,
q:[
['Firma zmienia ofertę dopiero wtedy, gdy straciła połowę klientów. Jaka to zmiana?',['Reaktywna','Proaktywna','Planowana z wyprzedzeniem','Ewolucyjna'],'Zmianę wymusiło zdarzenie.'],
['Producent aut spalinowych inwestuje w elektryki, zanim wymusi to rynek. Jaka to zmiana?',['Proaktywna','Reaktywna','Kryzysowa','Pozorna'],'Firma uprzedza zdarzenia.'],
['Jaka jest kolejność kroków w modelu Lewina?',['Rozmrożenie, zmiana, zamrożenie','Zmiana, rozmrożenie, zamrożenie','Planowanie, kontrola, doskonalenie','Zamrożenie, zmiana, rozmrożenie'],'Najpierw trzeba podważyć stare nawyki, na końcu utrwalić nowe.'],
['Po miesiącu od szkolenia ludzie wracają do starych metod. Którego kroku zabrakło?',['Zamrożenia','Rozmrożenia','Samej zmiany','Analizy rynku'],'Nowy sposób pracy nie stał się normą.'],
['Co najlepiej zmniejsza opór wobec zmiany?',['Włączenie pracowników w decyzje','Ogłoszenie zmiany w ostatniej chwili','Zakaz rozmów o zmianie w zespole','Kary dla osób, które zadają pytania'],'Człowiek łatwiej przyjmuje zmianę, na którą miał wpływ.']
]},
{id:'d_dosk',d:1,nr:111,n:'Funkcje nauki, doskonałe firmy',o:'Peters i Waterman, 8 cech',z:'lista zagadnień i notatki z poprzednich lat; 8 cech według książki z 1982 roku, bo notatki podają inne',
m:`<h3>Funkcje nauki</h3><ul><li><b>Opisowa:</b> jak jest. Raport o rotacji pracowników.</li><li><b>Wyjaśniająca:</b> dlaczego. Ludzie odchodzą przez brak awansów.</li><li><b>Przewidująca:</b> co będzie. Bez zmian odejdzie kolejne 10%.</li><li><b>Instrumentalna:</b> jak rozwiązać problem. Wprowadź ścieżki kariery.</li><li><b>Ideologiczna:</b> kształtuje wartości i przekonania.</li></ul>
<h3>8 cech doskonałych przedsiębiorstw</h3><p>Peters i Waterman opisali je w książce „In Search of Excellence” (1982).</p>
<ol><li>Nastawienie na działanie.</li><li>Blisko klienta.</li><li>Autonomia i przedsiębiorczość.</li><li>Wydajność dzięki ludziom.</li><li>Praktyczne kierowanie się wartościami.</li><li>Trzymanie się tego, na czym firma się zna.</li><li>Prosta struktura, mały sztab.</li><li>Jednocześnie luz i dyscyplina: wspólne wartości są sztywne, sposób pracy swobodny.</li></ol>
<p>Krytyka: część opisanych firm wkrótce wpadła w kłopoty. Cechy z przeszłości nie gwarantują sukcesu.</p>
<p class="pul">Pułapka: „trzymanie się tego, na czym się znasz” oznacza ostrożność wobec wchodzenia w obce branże.</p>`,
q:[
['Badanie ustala, dlaczego ludzie odchodzą z firmy. Jaka to funkcja nauki?',['Wyjaśniająca','Opisowa','Przewidująca','Ideologiczna'],'Pytanie „dlaczego” dotyczy przyczyn.'],
['Która cecha należy do listy Petersa i Watermana?',['Prosta struktura i mały sztab','Rozbudowana kontrola centralna','Wejście w wiele obcych branż','Długie analizy przed działaniem'],'Pozostałe odpowiedzi są przeciwieństwem ich zaleceń.'],
['Co znaczy „jednocześnie luz i dyscyplina”?',['Wartości są wspólne, a sposób pracy swobodny','Praca zdalna w piątki, a biuro w inne dni','Zarząd ma swobodę, a pracownicy ścisłe normy','Luźne cele na początku roku, a sztywne na końcu'],'Firma pilnuje kilku zasad, resztę zostawia ludziom.'],
['Producent butów odrzuca pomysł otwarcia banku. Którą cechę doskonałych firm to pokazuje?',['Trzymanie się tego, na czym się zna','Silne nastawienie na działanie','Autonomię i przedsiębiorczość','Bliskość klienta'],'Firma rozwija to, co umie.'],
['Jaki zarzut stawia się książce Petersa i Watermana?',['Część opisanych firm szybko straciła pozycję','Autorzy nie zbadali żadnej prawdziwej firmy','Autorzy opisali tylko firmy z Japonii','Książka zaleca rozbudowę biurokracji'],'Dawne sukcesy nie gwarantują przyszłych.']
]},
{id:'d_oceany',d:1,nr:112,n:'Oceany, innowacje, CSR',o:'Kim i Mauborgne, Schumpeter, Carroll',z:'testy i notatki z poprzednich lat; opis uzupełniony ogólną wiedzą',
m:`<h3>Czerwony i błękitny ocean</h3><p>Pojęcia wprowadzili W. Chan Kim i Renée Mauborgne.</p>
<ul><li><b>Czerwony ocean:</b> istniejący rynek i ostra walka o tych samych klientów.</li><li><b>Błękitny ocean:</b> nowa przestrzeń rynkowa, w której konkurencja na razie się nie liczy.</li></ul>
<p>Przykład: Cirque du Soleil połączył cyrk z teatrem i zrezygnował ze zwierząt. Przyciągnął dorosłych, którzy do cyrku nie chodzili.</p>
<h3>Innowacje według Schumpetera</h3><ol><li>nowy produkt</li><li>nowa metoda produkcji</li><li>nowy rynek zbytu</li><li>nowe źródło surowców</li><li>nowa organizacja branży</li></ol>
<p><b>Twórcza destrukcja:</b> nowe rozwiązania wypierają stare. Streaming zastąpił wypożyczalnie filmów.</p>
<h3>Piramida CSR Carrolla, od dołu</h3><ol><li><b>Ekonomiczna:</b> zarabiaj.</li><li><b>Prawna:</b> przestrzegaj prawa.</li><li><b>Etyczna:</b> postępuj uczciwie, także gdy prawo tego nie wymaga.</li><li><b>Filantropijna:</b> pomagaj z własnej woli.</li></ol>
<h3>ESG</h3><p>Trzy obszary oceny firmy: środowisko (E), społeczeństwo (S), ład korporacyjny (G). ESG da się mierzyć i raportować.</p>
<p class="pul">Pułapka: według Schumpetera sam pomysł to wynalazek. Innowacja zaczyna się przy pierwszym zastosowaniu na rynku.</p>`,
q:[
['Pięć sieci siłowni walczy o tych samych klientów coraz niższą ceną. Co to jest?',['Czerwony ocean','Błękitny ocean','Twórcza destrukcja','Organizacja sieciowa'],'Istniejący rynek i ostra rywalizacja to czerwony ocean.'],
['Na czym polega strategia błękitnego oceanu?',['Na stworzeniu nowej przestrzeni rynkowej','Na obniżaniu cen poniżej konkurencji','Na przejęciu największego konkurenta','Na kopiowaniu praktyk lidera rynku'],'Firma szuka klientów, o których nikt jeszcze nie walczy.'],
['Co według Schumpetera jest innowacją?',['Wejście na nowy rynek zbytu','Obniżka ceny starego produktu','Wzrost produkcji tą samą metodą','Zatrudnienie większej liczby osób'],'Nowy rynek to jeden z pięciu rodzajów na jego liście.'],
['Co jest podstawą piramidy CSR Carrolla?',['Odpowiedzialność ekonomiczna','Odpowiedzialność prawna','Odpowiedzialność etyczna','Odpowiedzialność filantropijna'],'Firma, która nie zarabia, nie utrzyma pozostałych poziomów.'],
['Firma z własnej woli funduje stypendia. Który to poziom piramidy Carrolla?',['Filantropijny','Prawny','Etyczny','Ekonomiczny'],'Tego nikt nie wymaga ani nie oczekuje jako normy.'],
['Co oznacza litera G w ESG?',['Ład korporacyjny','Globalizację','Gospodarkę obiegu zamkniętego','Generowanie zysku'],'G pochodzi od „governance”: zarząd, przejrzystość, walka z korupcją.'],
['Aparaty cyfrowe wyparły klisze i upadły zakłady fotograficzne. Jak nazwałby to Schumpeter?',['Twórcza destrukcja','Rosnący efekt skali','Błękitny ocean','Synergia'],'Nowe rozwiązanie niszczy stare.']
]}
);
window.WSP.TEMATY.sort((a,b)=>(a.nr||99)-(b.nr||99));
window.WSP.TEMATY.forEach(t=>{if(t.d)delete t.nr});
if(typeof module!=='undefined')module.exports=window.WSP;
