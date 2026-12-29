// Język R. Pytania „Co wypisze…”, luki (___) i błędy uruchamia w prawdziwym R skrypt _testy/uruchom-kod.js.
// k() to blok kodu, c() to kod w zdaniu. Poprawna odpowiedź zawsze pierwsza, aplikacja miesza sama.
(function(){
const es=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const k=s=>'<pre>'+es(s.trim())+'</pre>',c=s=>'<code>'+es(s)+'</code>';
const W=(kod,d,z,w)=>['Co wypisze R?'+k(kod),[d,...z].map(c),w];
const L=(co,kod,d,z,w)=>[co+' Co wpisać w lukę?'+k(kod),[d,...z].map(c),w];
const B=(kod,d,z,w)=>['Ten kod kończy się błędem. Dlaczego?'+k(kod),[d,...z],w];
window.APKA={klucz:'egz_r_v1',test:20,prog:12,BRAKI:[],TEMATY:[
{id:'start',nr:1,n:'Obiekty i przypisanie',o:'Strzałka, nazwy, konsola',z:'wykład 3; wprowadzenie do R, rozdz. 3 i 4',
m:`<p>W R zapisujesz wynik pod nazwą. Taka nazwa z zawartością to <b>obiekt</b>.</p>${k(`x <- 5
x + 2`)}<p>${c('<-')} znaczy „zapisz pod nazwą”. Druga linia wypisze ${c('[1] 7')}. Znaczek ${c('[1]')} to numer pierwszego elementu w wierszu wyniku. Nie jest częścią wyniku.</p>
<h3>Co warto wiedzieć</h3>
<ul><li>Samo ${c('x <- 5')} nic nie wypisuje. Żeby zobaczyć wynik, wpisz ${c('x')}.</li><li>${c('x + 2')} nie zmienia ${c('x')}. Zmieni go dopiero ${c('x <- x + 2')}.</li><li>Tekst piszesz w cudzysłowie: ${c('imie <- "Anna"')}.</li><li>${c('#')} zaczyna komentarz. R pomija resztę linii.</li><li>${c('ls()')} pokazuje obiekty w pamięci, ${c('rm(x)')} usuwa obiekt.</li><li>${c('?mean')} otwiera pomoc.</li></ul>
<p class="pul">Pułapka: R odróżnia wielkie i małe litery. ${c('Wiek')} i ${c('wiek')} to dwa różne obiekty.</p>`,
q:[
W(`x <- 5
x + 2
x`,'7 i 5',['7 i 7','5 i 7','5 i 5'],'Dodawanie bez strzałki pokazuje wynik, ale nie zmienia x. Dlatego druga wartość to nadal 5.'),
W(`x <- 3
x <- x * 2
x`,'6',['3','5','9'],'Strzałka nadpisała x wynikiem 3 × 2.'),
L('Chcesz zapisać liczbę 20 pod nazwą wiek.','wiek ___ 20','<-',['==','->','%in%'],'Strzałka wskazuje nazwę, do której trafia wartość. == to porównanie.'),
B(`Wiek <- 20
wiek + 1`,'R odróżnia wielkie i małe litery',['Liczba 20 musi być w cudzysłowie','Nie można dodawać do obiektu','Nazwa nie może mieć czterech liter'],'Obiekt nazywa się Wiek. R napisze: object \'wiek\' not found.'),
B(`imie <- Anna
imie`,'Tekst musi być w cudzysłowie',['Nazwa imie jest zastrzeżona','Trzeba użyć znaku równości','Tekstu nie da się zapisać w R'],'Bez cudzysłowu R szuka obiektu o nazwie Anna.'),
['Co robi znak # w kodzie R?',['Zaczyna komentarz, którego R nie wykonuje','Usuwa obiekt zapisany w następnej linii','Wypisuje wynik działania na ekranie','Kończy działanie całego programu'],'Komentarze są dla ludzi. Opisuj nimi kroki analizy.']
]},
{id:'wektory',nr:2,n:'Wektory',o:'c(), działania na wielu liczbach',z:'wykład 3; wprowadzenie do R, rozdz. 4.5',
m:`<p><b>Wektor</b> to ciąg wartości jednego typu, np. odpowiedzi wszystkich osób na jedno pytanie. Tworzy go funkcja ${c('c()')}.</p>${k(`x <- c(2, 4, 6)
x + 1        # 3 5 7
x * 2        # 4 8 12
sum(x)       # 12
length(x)    # 3`)}
<p>Działanie wykonuje się na każdym elemencie osobno.</p>
<h3>Wybieranie po numerze</h3>${k(`x[1]         # pierwszy: 2
x[c(1, 3)]   # 2 6
x[-1]        # bez pierwszego: 4 6`)}
<h3>Szybkie ciągi</h3>${k(`1:5                  # 1 2 3 4 5
seq(0, 10, by = 5)   # 0 5 10
rep(1, 3)            # 1 1 1`)}
<p class="pul">Pułapka: R numeruje od 1. Gdy w ${c('c()')} zmieszasz liczby z tekstem, wszystko stanie się tekstem.</p>`,
q:[
W(`x <- c(1, 2, 3)
x * 2`,'2 4 6',['12','1 2 3 2','1 2 3 1 2 3'],'Mnożenie działa na każdy element osobno.'),
W(`x <- c(10, 20, 30, 40)
x[2]`,'20',['10','30','2'],'Numeracja zaczyna się od 1, więc drugi element to 20.'),
W(`x <- c(5, 8, 11)
x[-1]`,'8 11',['5 8','11','-5'],'Minus przed numerem oznacza „wszystko oprócz tego elementu”.'),
W(`x <- c(4, 6, 8)
length(x)`,'3',['18','6','8'],'length() liczy elementy. Sumę daje sum().'),
W('seq(2, 10, by = 4)','2 6 10',['2 4 10','2 4 6 8 10','4 8'],'Zaczynasz od 2 i dodajesz po 4, aż dojdziesz do 10.'),
B('x <- (3, 5, 7)','Brakuje c przed nawiasem',['Liczby trzeba oddzielić średnikami','Wektor musi mieć parzystą długość','Brakuje cudzysłowów przy liczbach'],'Wektor tworzysz funkcją: c(3, 5, 7).'),
L('Chcesz dostać ostatni z czterech elementów.',`x <- c(3, 6, 9, 12)
x___`,'[4]',['(4)','{4}','$4'],'Elementy wybierasz nawiasem kwadratowym. Okrągły służy do wywołania funkcji.')
]},
{id:'logika',nr:3,n:'Warunki i filtrowanie',o:'TRUE, FALSE, wybieranie danych',z:'wykład 3; wprowadzenie do R, rozdz. 4.4 i 4.5',
m:`<p>Porównanie daje ${c('TRUE')} (prawda) albo ${c('FALSE')} (fałsz) dla każdego elementu.</p>${k(`wiek <- c(18, 25, 31)
wiek > 20         # FALSE TRUE TRUE
wiek[wiek > 20]   # 25 31`)}
<table><tr><th>Zapis</th><th>Znaczenie</th></tr><tr><td>${c('==')}</td><td>równe</td></tr><tr><td>${c('!=')}</td><td>różne</td></tr><tr><td>${c('>=')} ${c('<=')}</td><td>co najmniej, co najwyżej</td></tr><tr><td>${c('&')}</td><td>i (oba warunki)</td></tr><tr><td>${c('|')}</td><td>lub (wystarczy jeden)</td></tr><tr><td>${c('%in%')}</td><td>jest na liście</td></tr></table>
<h3>Liczenie osób</h3>
<p>${c('TRUE')} liczy się jako 1, a ${c('FALSE')} jako 0. Dlatego:</p>${k(`sum(wiek > 20)    # ile osób: 2
mean(wiek > 20)   # jaka część: 0.6666667`)}
<p class="pul">Pułapka: ${c('=')} przypisuje, a ${c('==')} porównuje. W warunku zawsze dwa znaki.</p>`,
q:[
W(`x <- c(1, 5, 9)
x > 4`,'FALSE TRUE TRUE',['5 9','2','TRUE FALSE FALSE'],'Samo porównanie daje prawdę lub fałsz dla każdego elementu. Wartości dostaniesz przez x[x > 4].'),
W(`x <- c(1, 5, 9)
x[x > 4]`,'5 9',['FALSE TRUE TRUE','1','2 3'],'W nawiasie jest warunek, więc R zostawia elementy, które go spełniają.'),
W(`ocena <- c(5, 3, 4, 5, 2)
sum(ocena >= 4)`,'3',['14','19','4'],'TRUE liczy się jako 1. Warunek spełniają 5, 4 i 5, czyli trzy osoby.'),
W(`plec <- c("K", "M", "K", "K")
mean(plec == "K")`,'0.75',['3','0.25','1'],'Średnia z prawd i fałszów to udział. Trzy z czterech osób to 75%.'),
L('Chcesz wybrać osoby od 20 do 30 lat.',`wiek <- c(18, 22, 30, 41)
wiek[wiek >= 20 ___ wiek <= 30]`,'&',['|','+','=='],'Oba warunki muszą być spełnione. Znak | przepuściłby wszystkich.'),
L('Chcesz osoby, które odpowiedziały „Tak” albo „Raczej tak”.',`odp <- c("Tak", "Nie", "Raczej tak")
odp[odp ___ c("Tak", "Raczej tak")]`,'%in%',['==','&','<-'],'%in% sprawdza, czy wartość jest na liście. == porównywałoby elementy parami.')
]},
{id:'ramka',nr:4,n:'Ramka danych',o:'Tabela z ankietą: wiersze i kolumny',z:'wykład 3; wprowadzenie do R, rozdz. 5.2',
m:`<p><b>Ramka danych</b> (data.frame) to tabela. Wiersz to respondent, kolumna to zmienna. Każda kolumna może mieć inny typ, ale wszystkie mają tyle samo wierszy.</p>${k(`df <- data.frame(
  imie = c("Ola", "Jan", "Ewa"),
  wiek = c(20, 24, 22),
  ocena = c(5, 3, 4)
)`)}
<table><tr><th>Kod</th><th>Co daje</th></tr><tr><td>${c('df$wiek')}</td><td>kolumnę wiek</td></tr><tr><td>${c('df[1, ]')}</td><td>pierwszy wiersz</td></tr><tr><td>${c('df[, 2]')}</td><td>drugą kolumnę</td></tr><tr><td>${c('df[2, 3]')}</td><td>wiersz 2, kolumna 3</td></tr><tr><td>${c('df[df$wiek > 21, ]')}</td><td>osoby starsze niż 21 lat</td></tr><tr><td>${c('dim(df)')}</td><td>liczbę wierszy i kolumn</td></tr><tr><td>${c('names(df)')}</td><td>nazwy kolumn</td></tr><tr><td>${c('head(df)')}</td><td>pierwsze 6 wierszy</td></tr></table>
<p>Nowa kolumna: ${c('df$punkty <- df$ocena * 10')}.</p>
<p class="pul">Pułapka: w ${c('df[wiersze, kolumny]')} przecinek jest obowiązkowy przy filtrowaniu wierszy. Puste miejsce po przecinku znaczy „wszystkie kolumny”.</p>`,
q:[
W(`df <- data.frame(a = c(1, 2, 3),
                 b = c(4, 5, 6))
dim(df)`,'3 2',['2 3','6','3 3'],'Najpierw wiersze, potem kolumny: 3 wiersze i 2 kolumny.'),
W(`df <- data.frame(a = c(1, 2, 3),
                 b = c(4, 5, 6))
df[2, 2]`,'5',['2','4','3'],'Drugi wiersz, druga kolumna. Druga kolumna to b.'),
W(`df <- data.frame(plec = c("K", "M", "K"),
                 wiek = c(20, 23, 25))
df$wiek[df$plec == "K"]`,'20 25',['23','20 23','2'],'Bierzesz kolumnę wiek tylko tam, gdzie płeć to K.'),
L('Chcesz wyciągnąć kolumnę wiek.',`df <- data.frame(wiek = c(20, 24))
df___wiek`,'$',['@','#','&'],'Znak $ łączy nazwę ramki z nazwą kolumny.'),
L('Chcesz wszystkie kolumny osób powyżej 21 lat.',`df <- data.frame(wiek = c(20, 24),
                 ocena = c(3, 5))
df[df$wiek > 21___]`,',',[';',':','$'],'Przed przecinkiem są wiersze, po nim kolumny. Puste miejsce oznacza wszystkie.'),
B(`df <- data.frame(a = c(1, 2, 3),
                 b = c(4, 5))`,'Kolumny mają różną długość',['Nazwy kolumn są za krótkie','Ramka musi zawierać tekst','Brakuje znaku $ przed nazwą'],'Każda kolumna musi mieć tyle samo wierszy.'),
['Co w ramce danych z ankiety oznacza jeden wiersz?',['Jednego respondenta','Jedno pytanie ankiety','Jeden typ zmiennej','Jedną skalę odpowiedzi'],'Pytania są w kolumnach.']
]},
{id:'typy',nr:5,n:'Typy zmiennych',o:'Liczba, tekst, kategoria',z:'wprowadzenie do R, rozdz. 5.2 i 5.3; zadanie warsztatowe; szczegóły uzupełnione z ogólnej wiedzy',
m:`<table><tr><th>Typ</th><th>Przykład</th><th>Skala</th></tr><tr><td>numeric</td><td>${c('c(20, 21)')}</td><td>ilościowa</td></tr><tr><td>character</td><td>${c('c("Ola", "Jan")')}</td><td>zwykły tekst</td></tr><tr><td>factor</td><td>${c('factor(plec)')}</td><td>nominalna</td></tr><tr><td>ordered</td><td>${c('factor(..., ordered = TRUE)')}</td><td>porządkowa</td></tr><tr><td>logical</td><td>${c('c(TRUE, FALSE)')}</td><td>tak lub nie</td></tr></table>
<p>Typ jednej zmiennej sprawdzisz przez ${c('class(x)')}. Całą ramkę opisze ${c('str(dane)')}: liczba wierszy, kolumny i ich typy.</p>
<h3>Kolejność kategorii</h3>${k(`f <- factor(c("duzo", "malo"),
  levels = c("malo", "duzo"),
  ordered = TRUE)`)}
<p>Bez ${c('levels')} R ustawi kategorie alfabetycznie.</p>
<h3>Zamiana typu</h3>
<p>${c('as.numeric("5")')} daje liczbę 5. ${c('as.numeric("piec")')} daje ${c('NA')} i ostrzeżenie.</p>
<p class="pul">Pułapka: ${c('as.numeric()')} na zmiennej typu factor zwraca numery kategorii. Najpierw zamień ją na tekst: ${c('as.numeric(as.character(f))')}.</p>`,
q:[
W(`x <- c(1, 2, "3")
class(x)`,'character',['numeric','factor','logical'],'Jeden tekst zamienia cały wektor na tekst.'),
W(`f <- factor(c("10", "20", "10"))
as.numeric(f)`,'1 2 1',['10 20 10','10 20','NA NA NA'],'Dostajesz numery kategorii, a nie wartości. To częsty błąd przy ankietach.'),
W(`f <- factor(c("wysoki", "niski", "sredni"))
levels(f)`,'niski sredni wysoki',['wysoki niski sredni','niski wysoki sredni','wysoki sredni niski'],'Bez argumentu levels kolejność jest alfabetyczna.'),
B(`wiek <- c("20", "22")
wiek + 1`,'Wartości są tekstem, a nie liczbami',['Wektor ma za mało elementów','Do wektora nie można dodać liczby','Brakuje przecinka po liczbie 1'],'Cudzysłów robi z liczby tekst. Pomoże as.numeric(wiek).'),
L('Chcesz zobaczyć typy wszystkich kolumn naraz.',`df <- data.frame(plec = c("K", "M"),
                 wiek = c(20, 24))
___(df)`,'str',['sum','sd','sqrt'],'str() pokazuje budowę ramki: liczbę wierszy, kolumny i ich typy.'),
['Odpowiedzi „nigdy, czasem, często” chcesz pokazać na wykresie w tej kolejności. Co zrobisz?',['Ustawię kolejność w factor() przez levels','Posortuję wiersze ramki alfabetycznie','Zamienię odpowiedzi na typ logical','Usunę powtarzające się odpowiedzi'],'Alfabetycznie „często” byłoby przed „nigdy”. levels ustala właściwy porządek.']
]},
{id:'csv',nr:6,n:'Wczytanie danych',o:'read.csv, separator, przecinek',z:'wykład 3; wprowadzenie do R, rozdz. 6.3; read.csv2 z ogólnej wiedzy',
m:`${k(`dane <- read.csv("ankieta.csv",
  header = TRUE,
  sep = ",",
  na.strings = c("", "NA"))`)}
<table><tr><th>Argument</th><th>Znaczenie</th></tr><tr><td>${c('header')}</td><td>czy pierwszy wiersz to nazwy kolumn</td></tr><tr><td>${c('sep')}</td><td>znak między kolumnami</td></tr><tr><td>${c('dec')}</td><td>znak dziesiętny</td></tr><tr><td>${c('na.strings')}</td><td>co uznać za brak danych</td></tr></table>
<h3>Polski Excel</h3>
<p>Zapisuje CSV ze średnikami i przecinkiem dziesiętnym. Użyj ${c('read.csv2()')}, który ma ${c('sep = ";"')} i ${c('dec = ","')} ustawione od razu.</p>
<h3>Gdzie R szuka pliku</h3>
<p>W katalogu roboczym. ${c('getwd()')} go pokazuje, ${c('setwd("ścieżka")')} zmienia. W RStudio: Session, Set Working Directory.</p>
<h3>Po wczytaniu od razu sprawdź</h3>${k(`dim(dane)
str(dane)
head(dane)`)}
<p>Plik Excela wczytasz przez ${c('read_excel()')} z pakietu readxl. Wynik zapiszesz przez ${c('write.csv(dane, "wynik.csv")')}.</p>
<p class="pul">Pułapka: jeśli po wczytaniu masz jedną kolumnę zamiast dziesięciu, podałeś zły separator.</p>`,
q:[
['Plik ma 12 kolumn, a po wczytaniu R widzi jedną. Co sprawdzisz najpierw?',['Separator, czyli sep','Liczbę braków danych','Typ wykresu w RStudio','Wersję pakietu readxl'],'Gdy plik ma średniki, a R szuka przecinków, cały wiersz trafia do jednej kolumny.'],
W(`d <- read.csv(text = "wiek;ocena
20;4
22;5", sep = ";")
dim(d)`,'2 2',['3 2','2 1','3 1'],'Pierwszy wiersz to nagłówek, więc zostają 2 wiersze danych i 2 kolumny.'),
W(`d <- read.csv(text = "wiek
20

22
brak", na.strings = "brak")
sum(is.na(d$wiek))`,'1',['0','2','3'],'na.strings zamienia słowo „brak” na NA. Pustą linię read.csv pomija.'),
['Plik z polskiego Excela ma średniki i liczby typu 3,5. Czego użyjesz?',[c('read.csv2()'),c('write.csv()'),c('read.csv()'),c('source()')],'read.csv2 ma domyślnie średnik między kolumnami i przecinek dziesiętny.'],
B('dane <- read.csv("nie_ma_takiego_pliku.csv")','R nie znalazł pliku w katalogu roboczym',['Plik ma zbyt wiele wierszy z danymi','Funkcja read.csv wymaga pakietu','Nazwa dane jest zajęta przez R'],'Komunikat: cannot open file. Sprawdź nazwę i getwd().'),
['Co robi header = TRUE?',['Traktuje pierwszy wiersz jako nazwy kolumn','Usuwa pierwszy wiersz z pliku na dysku','Dodaje numer każdego respondenta','Pogrubia nazwy kolumn w tabeli'],'Gdy ustawisz FALSE, nazwy kolumn trafią do danych jako pierwszy respondent.']
]},
{id:'braki',nr:7,n:'Braki, powtórzenia, błędne wartości',o:'Sprawdzenie danych przed analizą',z:'zadanie warsztatowe; wprowadzenie do R, rozdz. 4.4; szczegóły uzupełnione z ogólnej wiedzy',
m:`<p>${c('NA')} oznacza brak danych. Większość obliczeń z ${c('NA')} daje ${c('NA')}, bo R nie zna wyniku.</p>${k(`x <- c(4, NA, 5)
mean(x)                 # NA
mean(x, na.rm = TRUE)   # 4.5
is.na(x)                # FALSE TRUE FALSE`)}
<h3>Lista kontrolna</h3>
<table><tr><th>Pytanie</th><th>Kod</th></tr><tr><td>Ile braków w kolumnach?</td><td>${c('colSums(is.na(dane))')}</td></tr><tr><td>Ile powtórzonych wierszy?</td><td>${c('sum(duplicated(dane))')}</td></tr><tr><td>Czy skala mieści się w 1-5?</td><td>${c('range(dane$ocena, na.rm = TRUE)')}</td></tr><tr><td>Jakie odpowiedzi wystąpiły?</td><td>${c('table(dane$plec)')}</td></tr></table>
<h3>Co z tym zrobić</h3>
<ul><li>Pracuj na kopii, oryginału nie zmieniaj: ${c('czyste <- dane')}.</li><li>Napisz w raporcie, ile obserwacji pominięto i dlaczego.</li><li>${c('na.omit(dane)')} usuwa każdy wiersz z choćby jednym brakiem. Możesz stracić dużo osób.</li><li>Dwa identyczne wiersze w anonimowej ankiecie mogą być odpowiedziami dwóch osób. Nie usuwaj ich bez sprawdzenia.</li></ul>
<p class="pul">Pułapka: ${c('x == NA')} nie działa i zwraca same ${c('NA')}. Użyj ${c('is.na(x)')}.</p>`,
q:[
W(`x <- c(2, NA, 4)
mean(x)`,'NA',['3','2','6'],'Jeden brak wystarczy. Średnią z pozostałych da na.rm = TRUE.'),
W(`x <- c(2, NA, 4)
mean(x, na.rm = TRUE)`,'3',['2','NA','6'],'R pomija brak i dzieli przez 2: (2 + 4) / 2.'),
W(`x <- c(1, NA, 3, NA)
sum(is.na(x))`,'2',['4','NA','1'],'is.na() daje TRUE dla braków, a sum() liczy, ile ich jest.'),
W(`x <- c(5, 5, 7, 5)
sum(duplicated(x))`,'2',['3','1','4'],'Pierwsza piątka nie jest powtórzeniem. Liczą się dwie następne.'),
L('Chcesz policzyć braki w każdej kolumnie.',`df <- data.frame(a = c(1, NA), b = c(3, 4))
___(is.na(df))`,'colSums',['length','names','class'],'colSums sumuje prawdy w kolumnach, więc dostajesz liczbę braków dla każdej zmiennej.'),
['W skali 1-5 znajdujesz odpowiedź 55. Co jest najlepszym krokiem?',['Oznaczyć ją jako błąd i opisać to w raporcie','Zostawić ją, bo dane to dane, i liczyć dalej','Usunąć całe pytanie ze wszystkich analiz','Zmienić ją w oryginalnym pliku na wartość 5'],'Nie wiesz, czy miało być 5. Oryginału nie zmieniasz, a decyzję uzasadniasz.']
]},
{id:'opis',nr:8,n:'Średnia, mediana, odchylenie',o:'Opis zmiennej ilościowej i różnice wobec testu',z:'wykład 3; wprowadzenie do R, rozdz. 4.5; zadanie warsztatowe; typy kwartyli z ogólnej wiedzy',
m:`<table><tr><th>Miara</th><th>Kod</th></tr><tr><td>średnia</td><td>${c('mean(x)')}</td></tr><tr><td>mediana</td><td>${c('median(x)')}</td></tr><tr><td>odchylenie standardowe</td><td>${c('sd(x)')}</td></tr><tr><td>wariancja</td><td>${c('var(x)')}</td></tr><tr><td>minimum i maksimum</td><td>${c('range(x)')}</td></tr><tr><td>rozstęp</td><td>${c('max(x) - min(x)')}</td></tr><tr><td>kwartyle</td><td>${c('quantile(x)')}</td></tr><tr><td>średnia ważona</td><td>${c('weighted.mean(x, w)')}</td></tr><tr><td>wszystko naraz</td><td>${c('summary(x)')}</td></tr></table>
<h3>Różnice wobec zadań z kolokwium</h3>
<ul><li><b>Wariancja:</b> ${c('var()')} i ${c('sd()')} dzielą przez n − 1. W zadaniach z kolokwium dzielisz przez n, więc wynik wychodzi mniejszy.</li><li><b>Kwartyle:</b> ${c('quantile()')} domyślnie interpoluje. Metoda połówek z kolokwium może dać inną liczbę.</li></ul>
<h3>Dominanta</h3>
<p>Funkcja ${c('mode()')} w R podaje sposób przechowywania danych. Dominantę odczytasz z tabeli: ${c('table(x)')}.</p>
<p class="pul">Pułapka: skala 1-5 jest porządkowa. W raporcie podaj dla niej medianę i odsetki.</p>`,
q:[
W(`x <- c(2, 4, 4, 10)
median(x)`,'4',['5','20','2'],'Dwie środkowe wartości to 4 i 4. Średnia wynosi 5.'),
W(`x <- c(1, 2, 3)
var(x)`,'1',['0.6666667','2','0.5'],'Suma kwadratów odchyleń to 2. R dzieli przez n − 1, czyli przez 2. Dzielenie przez 3 dałoby 0,67.'),
W(`x <- c(3, 9, 5)
range(x)`,'3 9',['6','3 5','9 3'],'range() podaje minimum i maksimum. Rozstęp policzysz przez max(x) - min(x).'),
W('weighted.mean(c(3, 5), c(1, 3))','4.5',['4','18','6'],'(3 × 1 + 5 × 3) / (1 + 3) = 18 / 4 = 4,5.'),
W(`x <- c(1, 2, 3, 4)
quantile(x, 0.25, names = FALSE)`,'1.75',['1.5','1','2'],'R interpoluje. Metodą połówek z kolokwium wyszłoby 1,5.'),
['W raporcie masz ocenę satysfakcji w skali 1-5. Co podasz?',['Medianę i odsetki odpowiedzi','Wariancję i średnią ważoną','Sam rozstęp odpowiedzi','Test Shapiro-Wilka i wariancję'],'To skala porządkowa. Tak samo wymaga tego zadanie warsztatowe.'],
L('Chcesz policzyć odchylenie standardowe.',`godziny <- c(3, 5, 10)
___(godziny)`,'sd',['var','mean','range'],'sd to standard deviation. var to wariancja, czyli kwadrat odchylenia.')
]},
{id:'tabele',nr:9,n:'Liczebności i odsetki',o:'table, prop.table, round',z:'zadanie warsztatowe; wprowadzenie do R, rozdz. 5.2; prop.table z ogólnej wiedzy',
m:`${k(`plec <- c("K", "K", "M", "K")
tab <- table(plec)
tab                              # K 3, M 1
prop.table(tab)                  # 0.75 0.25
round(prop.table(tab) * 100, 1)  # 75 25`)}
<ul><li>${c('table()')} liczy, ile razy wystąpiła każda odpowiedź.</li><li>${c('prop.table()')} zamienia liczebności na udziały.</li><li>${c('* 100')} daje procenty, a ${c('round(..., 1)')} jedno miejsce po przecinku.</li></ul>
<h3>Dwie zmienne naraz</h3>${k(`table(dane$plec, dane$odp)`)}
<p>Pierwsza zmienna to wiersze, druga to kolumny. Procenty liczysz na trzy sposoby:</p>
<table><tr><th>Kod</th><th>100% to</th></tr><tr><td>${c('prop.table(t)')}</td><td>wszyscy</td></tr><tr><td>${c('prop.table(t, 1)')}</td><td>wiersz</td></tr><tr><td>${c('prop.table(t, 2)')}</td><td>kolumna</td></tr></table>
<p class="pul">Pułapka: przy porównaniu kobiet i mężczyzn licz procenty w obrębie płci. Inaczej większa grupa zawsze wypadnie wyżej. ${c('table()')} domyślnie pomija ${c('NA')}.</p>`,
q:[
W(`x <- c("Tak", "Nie", "Tak", "Tak")
table(x)[["Tak"]]`,'3',['4','0.75','1'],'table() liczy wystąpienia. „Tak” pojawia się trzy razy.'),
W(`x <- c("a", "b", "a", "a", "b")
prop.table(table(x))[["b"]]`,'0.4',['2','0.6','40'],'2 z 5 to 0,4. Procent dostaniesz po pomnożeniu przez 100.'),
W('round(66.6667, 1)','66.7',['66.6','67','66.67'],'Drugi argument to liczba miejsc po przecinku.'),
L('Wiersze to płeć. Chcesz procenty w obrębie każdej płci.',`t <- table(c("K", "K", "M"), c("Tak", "Nie", "Tak"))
prop.table(t, ___)`,'1',['2','3','100'],'1 oznacza wiersze, więc każda płeć sumuje się do 100%. 2 to kolumny.'),
W(`x <- c("K", "M", NA, "K")
sum(table(x))`,'3',['4','2','NA'],'table() pomija braki. Zobaczysz je po dodaniu useNA = "ifany".'),
['W próbie jest 80 kobiet i 20 mężczyzn. „Tak” odpowiedziało 40 kobiet i 15 mężczyzn. Co powiesz?',['Odsetek „tak” jest wyższy u mężczyzn','Odsetek „tak” jest wyższy u kobiet','Odsetek „tak” jest taki sam w obu grupach','Grup o różnej wielkości nie da się porównać'],'50% kobiet i 75% mężczyzn. Same liczebności wprowadzałyby w błąd.']
]},
{id:'wykresy',nr:10,n:'Wykresy',o:'Jaki wykres do jakich danych',z:'zadanie warsztatowe; wprowadzenie do R, rozdz. 7 i 9',
m:`<table><tr><th>Chcesz pokazać</th><th>Wykres</th><th>Kod</th></tr><tr><td>odpowiedzi w kategoriach</td><td>słupkowy</td><td>${c('barplot(table(x))')}</td></tr><tr><td>rozkład liczby, np. wieku</td><td>histogram</td><td>${c('hist(x)')}</td></tr><tr><td>liczbę w kilku grupach</td><td>pudełkowy</td><td>${c('boxplot(y ~ grupa)')}</td></tr><tr><td>związek dwóch liczb</td><td>punktowy</td><td>${c('plot(x, y)')}</td></tr></table>
<h3>Opis wykresu</h3>${k(`hist(dane$godziny,
  main = "Czas nauki studentów",
  xlab = "Godziny w tygodniu",
  ylab = "Liczba osób",
  col = "steelblue")`)}
<p>${c('main')} to tytuł, ${c('xlab')} i ${c('ylab')} to opisy osi. Zadanie warsztatowe wymaga tytułu, opisanych osi z jednostkami i krótkiego wniosku pod każdym wykresem.</p>
<h3>Jak czytać pudełko</h3>
<p>Gruba linia to mediana. Pudełko obejmuje środkowe 50% wyników. Punkty poza wąsami to wartości odstające.</p>
<p class="pul">Pułapka: ${c('barplot()')} potrzebuje policzonych liczebności. Tekstowych odpowiedzi nie narysuje, dopóki nie użyjesz ${c('table()')}.</p>`,
q:[
['Masz odpowiedzi „Tak”, „Nie”, „Nie wiem”. Jaki wykres wybierzesz?',['Słupkowy z tabeli liczebności','Histogram z dziesięcioma klasami','Punktowy z linią trendu','Pudełkowy z medianą odpowiedzi'],'To kategorie. Histogram służy do zmiennej ilościowej.'],
['Chcesz porównać czas nauki kobiet i mężczyzn. Który kod pasuje?',[c('boxplot(czas ~ plec)'),c('hist(plec)'),c('barplot(czas, plec)'),c('plot(table(czas))')],'Po lewej od ~ jest zmienna ilościowa, po prawej grupa.'],
L('Chcesz dodać tytuł wykresu.',`x <- c(2, 3, 3, 5)
hist(x, ___ = "Czas nauki")`,'main',['xlab','col','breaks'],'main to tytuł, xlab opis osi poziomej, col kolor, a breaks liczba klas.'),
B(`odp <- c("Tak", "Nie", "Tak")
barplot(odp)`,'Trzeba najpierw policzyć odpowiedzi przez table()',['Funkcja barplot() wymaga dwóch zmiennych liczbowych','Wykres słupkowy musi mieć podany kolor i tytuł','Odpowiedzi trzeba zapisać bez cudzysłowów'],'Zadziała barplot(table(odp)), bo wtedy R zna wysokość słupków.'),
['Co oznacza gruba linia w środku wykresu pudełkowego?',['Medianę','Średnią','Dominantę','Odchylenie'],'Domyślny boxplot nie pokazuje średniej.'],
['Jaki wykres pokaże związek między liczbą godzin nauki a wynikiem testu?',['Punktowy','Słupkowy','Histogram','Kołowy'],'Każdy punkt to jedna osoba: godziny na osi X, wynik na osi Y.']
]},
{id:'grupy',nr:11,n:'Porównanie dwóch grup',o:'Podział danych i ostrożny opis',z:'zadanie warsztatowe; wprowadzenie do R, rozdz. 5.2; tapply z ogólnej wiedzy',
m:`${k(`kobiety <- dane[dane$plec == "K", ]
mezczyzni <- dane[dane$plec == "M", ]
nrow(kobiety)
median(kobiety$godziny)
median(mezczyzni$godziny)`)}
<p>Krócej, od razu dla wszystkich grup:</p>${k(`tapply(dane$godziny, dane$plec, median)`)}
<p>Czytaj: weź godziny, podziel według płci, policz medianę.</p>
<h3>Co podać w raporcie</h3>
<ul><li>liczebność każdej grupy,</li><li>właściwą miarę: odsetki dla kategorii, medianę dla skali porządkowej, średnią lub medianę dla liczb,</li><li>wielkość różnicy.</li></ul>
<p>Przykład: „Mediana czasu nauki wynosi 6 godzin u kobiet (n = 40) i 4 godziny u mężczyzn (n = 22)”.</p>
<p class="pul">Pułapka: różnica w próbie nie oznacza od razu różnicy istotnej statystycznie. Bez testu pisz „w badanej próbie”.</p>`,
q:[
W(`czas <- c(2, 6, 4, 10)
plec <- c("K", "M", "K", "M")
tapply(czas, plec, mean)[["K"]]`,'3',['8','5.5','6'],'Kobiety mają wyniki 2 i 4, więc średnia to 3.'),
W(`df <- data.frame(plec = c("K", "M", "K"),
                 czas = c(1, 5, 3))
nrow(df[df$plec == "K", ])`,'2',['3','4','1'],'Filtr zostawia dwa wiersze z kobietami.'),
L('Chcesz medianę czasu w każdej grupie.',`czas <- c(2, 6, 4, 10)
grupa <- c("A", "B", "A", "B")
tapply(czas, ___, median)`,'grupa',['mean','czas > 4 &','"grupa"'],'Kolejność argumentów: co liczyć, według czego dzielić, jaką funkcją. Nazwa obiektu bez cudzysłowu.'),
['Mediana w grupie A to 5, a w grupie B 4. Testu nie było. Jak to opiszesz?',['W badanej próbie grupa A miała wyższą medianę','Grupa A jest istotnie lepsza od grupy B','Przynależność do grupy A podnosi wynik','W całej populacji grupa A ma wyższy wynik'],'Bez testu nie piszesz o istotności, a sama różnica nie dowodzi przyczyny.'],
['Dlaczego podajesz liczebność obu grup?',['Wynik z 3 osób jest mniej pewny niż z 80','R nie policzy bez niej mediany grup','Grupy muszą być zawsze równej wielkości','Liczebność zastępuje miarę rozrzutu'],'Czytelnik musi wiedzieć, na ilu osobach opiera się porównanie.']
]},
{id:'shapiro',nr:12,n:'Test Shapiro-Wilka',o:'Czy rozkład jest normalny',z:'zadanie warsztatowe; hipotezy z wykładu 6; uzupełnione z ogólnej wiedzy',
m:`<p>Test sprawdza, czy dane mogą pochodzić z rozkładu normalnego.</p>
<ul><li><b>H₀:</b> rozkład jest normalny.</li><li><b>H₁:</b> rozkład nie jest normalny.</li></ul>${k(`shapiro.test(dane$godziny)

# W = 0.87, p-value = 0.002`)}
<table><tr><th>Wynik</th><th>Decyzja</th><th>Co dalej</th></tr><tr><td>p &lt; 0,05</td><td>odrzucasz H₀, rozkład odbiega od normalnego</td><td>Spearman</td></tr><tr><td>p ≥ 0,05</td><td>brak podstaw do odrzucenia H₀</td><td>Pearson, jeśli związek jest liniowy</td></tr></table>
<h3>Gotowe zdanie do raportu</h3>
<p>„Test Shapiro-Wilka wskazał odstępstwo od rozkładu normalnego (W = 0,87; p = 0,002), dlatego użyto korelacji Spearmana”.</p>
<ul><li>Test robisz dla zmiennych ilościowych.</li><li>Działa dla prób od 3 do 5000 obserwacji.</li><li>Przy dużej próbie wykryje nawet drobne odchylenia, więc obejrzyj też histogram.</li></ul>
<p class="pul">Pułapka: tutaj małe p oznacza BRAK normalności. Wynik p ≥ 0,05 nie dowodzi, że rozkład jest normalny.</p>`,
q:[
['Wynik testu: W = 0.91, p-value = 0.003. Co z niego wynika?',['Rozkład odbiega od normalnego','Rozkład jest na pewno normalny','Związek zmiennych jest silny','Próba jest zbyt mała na test'],'p jest mniejsze od 0,05, więc odrzucasz H₀ o normalności.'],
['Wynik testu: W = 0.98, p-value = 0.41. Jaki wniosek jest poprawny?',['Brak podstaw do odrzucenia normalności','Udowodniono, że rozkład jest normalny','Rozkład istotnie odbiega od normalnego','41% obserwacji ma rozkład normalny'],'Test nie wykrył odstępstwa. To słabsze stwierdzenie niż dowód normalności.'],
['Jaka jest hipoteza zerowa w teście Shapiro-Wilka?',['Rozkład zmiennej jest normalny','Rozkład zmiennej nie jest normalny','Średnie w grupach są równe','Między zmiennymi nie ma związku'],'Dlatego małe p oznacza odejście od normalności.'],
L('Chcesz sprawdzić normalność rozkładu.',`godziny <- c(1, 2, 2, 3, 4, 9)
___(godziny)`,'shapiro.test',['cor.test','hist.test','normal'],'cor.test bada korelację. Pozostałych funkcji w R nie ma.'),
['Dla której zmiennej test Shapiro-Wilka ma sens?',['Liczby godzin nauki w tygodniu','Płci respondentów w ankiecie','Kierunku ukończonych studiów','Odpowiedzi „tak” lub „nie”'],'Test dotyczy zmiennych ilościowych. Dla kategorii nie ma rozkładu normalnego.'],
B(`plec <- c("K", "M", "K", "M")
shapiro.test(plec)`,'Test wymaga zmiennej liczbowej',['Test wymaga dokładnie dwóch grup','Brakuje poziomu istotności alfa','Trzeba najpierw policzyć medianę'],'R napisze: is.numeric(x) is not TRUE.')
]},
{id:'korelacja',nr:13,n:'Korelacja w R',o:'Pearson, Spearman, wartość p',z:'wykład 6; zadanie warsztatowe; składnia cor.test z ogólnej wiedzy',
m:`${k(`cor.test(dane$nauka, dane$wynik,
         method = "spearman",
         exact = FALSE)`)}
<table><tr><th></th><th>Pearson (r)</th><th>Spearman (ρ)</th></tr><tr><td>Dane</td><td>ilościowe, rozkład zbliżony do normalnego</td><td>porządkowe albo bez normalności</td></tr><tr><td>Związek</td><td>liniowy</td><td>monotoniczny</td></tr><tr><td>Wartości odstające</td><td>mocno zmieniają wynik</td><td>mają mniejszy wpływ</td></tr></table>
<h3>Cztery rzeczy do opisania</h3>
<ul><li><b>Kierunek:</b> plus, obie rosną razem. Minus, jedna rośnie, a druga maleje.</li><li><b>Siła</b> (tabela z wykładu 6): 0-0,3 słaba, 0,5-0,7 umiarkowana, 0,7-0,9 silna, od 0,9 bardzo silna. Przedziału 0,3-0,5 slajd nie nazywa.</li><li><b>Istotność:</b> p &lt; 0,05, związek istotny statystycznie.</li><li><b>Dlaczego ta metoda.</b></li></ul>
<h3>Gdzie w wyniku jest co</h3>${k(`p-value = 0.012
sample estimates:
 rho
0.54`)}
<p>${c('rho')} to współczynnik Spearmana, ${c('cor')} Pearsona. Argument ${c('exact = FALSE')} usuwa ostrzeżenie o powtarzających się wartościach.</p>
<p class="pul">Pułapka: p mówi o istotności, a nie o sile. Korelacja nie dowodzi przyczyny: lody i utonięcia rosną razem przez temperaturę.</p>`,
q:[
['Obie zmienne to oceny w skali 1-5. Którą korelację wybierzesz?',['Spearmana, bo skala jest porządkowa','Pearsona, bo odpowiedzi to liczby','Pearsona, bo skala ma pięć stopni','Żadnej, bo oceny nie mają kolejności'],'Spearman korzysta z rang, czyli z kolejności.'],
['Wynik: rho = -0.62, p-value = 0.001. Jak go opiszesz?',['Umiarkowany, ujemny, istotny','Umiarkowany, dodatni, istotny','Słaby, ujemny, nieistotny','Bardzo silny, ujemny, istotny'],'Minus to kierunek, 0,62 to siła umiarkowana, a p jest mniejsze od 0,05.'],
['Wynik: r = 0.15, p-value = 0.40. Jaki wniosek jest poprawny?',['Nie wykryto istotnego związku','Związek jest silny i istotny','Wykryto związek w 40% próby','Udowodniono brak związku'],'Brak istotności nie jest dowodem, że związku nie ma.'],
W(`x <- c(1, 2, 3, 4)
y <- c(8, 6, 4, 2)
cor(x, y)`,'-1',['1','0','-2'],'Punkty leżą na prostej opadającej, więc korelacja jest idealna ujemna.'),
W(`x <- c(1, 2, 3, 4, 5)
y <- c(60, 70, 65, 75, 85)
cor(x, y, method = "spearman")`,'0.9',['1','0.5','-0.9'],'To przykład z wykładu. Rangi y to 1, 3, 2, 4, 5, więc suma kwadratów różnic wynosi 2.'),
L('Chcesz korelację z wartością p.',`x <- c(1, 2, 3, 4, 5)
y <- c(2, 1, 4, 3, 6)
___(x, y)`,'cor.test',['cor','shapiro.test','table'],'cor() podaje sam współczynnik, bez p.'),
['Czas w aplikacji i ocena snu mają rho = -0.45, p = 0.01. Czego nie wolno napisać?',['Aplikacja pogarsza sen badanych','Związek jest istotny statystycznie','Dłuższy czas współwystępuje z gorszą oceną','Kierunek związku jest ujemny'],'To zdanie o przyczynie, a korelacja jej nie dowodzi.']
]},
{id:'regresja',nr:14,n:'Regresja liniowa',o:'lm(), wyraz wolny, nachylenie',z:'wykład 6; wprowadzenie do R, rozdz. 3.1',
m:`<p>Regresja szuka prostej <b>Y = a + bX</b>, która najlepiej pasuje do danych.</p>${k(`model <- lm(sprzedaz ~ reklama, data = dane)
summary(model)`)}
<p>Czytaj ${c('~')} jako „zależy od”. Po lewej jest zmienna wyjaśniana Y, po prawej wyjaśniająca X.</p>
<h3>Jak czytać wynik</h3>
<table><tr><th>W wyniku R</th><th>Znaczenie</th></tr><tr><td>(Intercept)</td><td>a: przewidywane Y, gdy X = 0</td></tr><tr><td>reklama</td><td>b: o ile średnio zmienia się Y, gdy X rośnie o 1</td></tr><tr><td>Pr(&gt;|t|)</td><td>wartość p dla współczynnika</td></tr><tr><td>Multiple R-squared</td><td>jaką część zmienności Y opisuje model</td></tr></table>
<h3>Przykład z wykładu</h3>
<p>Sprzedaż = 40 + 3 × reklama. Bez reklamy model przewiduje 40 sztuk. Każdy dodatkowy 1 tys. zł to średnio 3 sztuki więcej. Przy 10 tys. zł: 40 + 30 = 70 sztuk.</p>
<p>Korelacja opisuje siłę związku. Regresja daje równanie i pozwala prognozować.</p>
<p class="pul">Pułapka: wyraz wolny nie zawsze ma sens w praktyce. Nie prognozuj też daleko poza zakresem danych. Opis R-squared pochodzi z ogólnej wiedzy, nie ma go na slajdach.</p>`,
q:[
['Model: Sprzedaż = 40 + 3 × reklama (tys. zł). Ile przewiduje przy reklamie za 5 tys. zł?',['55 sztuk','43 sztuki','215 sztuk','15 sztuk'],'40 + 3 × 5 = 55.'],
['Co oznacza b = 3 w tym modelu: Sprzedaż = 40 + 3 × reklama?',['Reklama wyższa o 1 to średnio 3 sztuki więcej','Bez reklamy firma sprzeda przeciętnie 3 sztuki','Reklama wyjaśnia 3% zmian sprzedaży','Korelacja między zmiennymi wynosi 3'],'b to nachylenie. Sprzedaż bez reklamy to wyraz wolny, czyli 40.'],
L('Chcesz wyjaśniać wynik testu godzinami nauki.',`godziny <- c(1, 2, 3, 4)
wynik <- c(52, 55, 61, 64)
lm(wynik ___ godziny)`,'~',['<-','==','%in%'],'Tylda znaczy „zależy od”. Y stoi po lewej, X po prawej.'),
W(`x <- c(0, 1, 2)
y <- c(5, 7, 9)
coef(lm(y ~ x))[["x"]]`,'2',['5','7','9'],'Gdy x rośnie o 1, y rośnie o 2. Wyraz wolny wynosi 5.'),
['Czym regresja różni się od korelacji?',['Daje równanie, którym można prognozować','Działa tylko na zmiennych porządkowych','Dowodzi, że X jest przyczyną Y','Nie wymaga żadnych danych liczbowych'],'Korelacja opisuje siłę i kierunek. Żadna z tych metod sama nie dowodzi przyczyny.']
]},
{id:'bledy',nr:15,n:'Komunikaty błędów i skrypt',o:'Co R do ciebie mówi',z:'wprowadzenie do R, rozdz. 2.4, 3.3 i 4.8; zadanie warsztatowe; komunikaty sprawdzone w R',
m:`<table><tr><th>Komunikat</th><th>Co zrobić</th></tr><tr><td>object 'x' not found</td><td>sprawdź literówkę i wielkość liter, uruchom wcześniejsze linie</td></tr><tr><td>could not find function</td><td>sprawdź nazwę funkcji albo wczytaj pakiet</td></tr><tr><td>unexpected symbol</td><td>brakuje przecinka, operatora lub cudzysłowu</td></tr><tr><td>cannot open file</td><td>zła nazwa pliku lub katalog roboczy</td></tr><tr><td>non-numeric argument</td><td>liczysz na tekście, użyj ${c('as.numeric()')}</td></tr></table>
<p>Gdy w konsoli zamiast ${c('>')} widzisz ${c('+')}, R czeka na dokończenie, np. na nawias. Naciśnij Esc i popraw.</p>
<h3>Error a Warning</h3>
<p><b>Error</b> przerywa polecenie. <b>Warning</b> to ostrzeżenie: wynik jest, ale trzeba go sprawdzić.</p>
<h3>Pakiety</h3>
<p>${c('install.packages("readxl")')} robisz raz. ${c('library(readxl)')} na początku każdej sesji.</p>
<h3>Skrypt .R</h3>
<p>To plik z całym kodem. Kto go uruchomi, dostanie ten sam wynik. Kolejność: wczytanie, sprawdzenie danych, opis, wykresy, porównania, testy. Każdą część opisz komentarzem. W RStudio linię uruchomisz przez Ctrl + Enter (na Macu Cmd + Enter).</p>
<p class="pul">Pułapka: kod działający u ciebie może nie działać u innych, jeśli jakiś obiekt powstał tylko w konsoli. Przed oddaniem wyczyść pamięć i uruchom cały skrypt od początku.</p>`,
q:[
B(`liczby <- c(1, 2, 3)
maen(liczby)`,'W nazwie funkcji jest literówka',['Wektor musi być posortowany','Trzeba najpierw wczytać plik','Funkcja wymaga dwóch wektorów'],'R napisze: could not find function "maen". Poprawnie: mean.'),
B('x <- c(1 2 3)','Brakuje przecinków między liczbami',['Brakuje cudzysłowów przy liczbach','Nazwa x jest zajęta przez R','Wektor ma za mało elementów'],'To błąd składni: unexpected numeric constant.'),
B('sqrt("9")','Argument jest tekstem',['Liczba 9 jest za mała','Brakuje pakietu math','Pierwiastek wymaga wektora'],'Komunikat: non-numeric argument. Zadziała sqrt(9).'),
['Konsola pokazuje + zamiast >. Co to znaczy?',['Polecenie jest niedokończone','R dodał do siebie dwie liczby','Pakiet instaluje się w tle','Skrypt zakończył się błędem'],'Najczęściej brakuje nawiasu lub cudzysłowu. Esc przerywa polecenie.'],
['Zainstalowałeś pakiet wczoraj, a dziś R nie widzi jego funkcji. Co zrobisz?',['Wczytam go przez library()','Zainstaluję ponownie cały R','Usunę wszystkie obiekty z pamięci','Zmienię katalog roboczy projektu'],'Instalujesz raz, a wczytujesz w każdej sesji.'],
['Czym Warning różni się od Error?',['Polecenie działa, ale wynik trzeba sprawdzić','Polecenie zostało przerwane i nie ma wyniku','Oznacza, że plik z danymi został usunięty','Pojawia się tylko przy rysowaniu wykresów'],'Error zatrzymuje polecenie. Przy ostrzeżeniu wynik istnieje.'],
['Po co oddajesz plik .R razem z raportem?',['Żeby można było odtworzyć całą analizę','Żeby prowadzący zobaczył dane osobowe','Żeby raport miał więcej stron','Żeby R zapamiętał wykresy na stałe'],'Ten sam kod na tych samych danych daje te same wyniki.']
]}
]};
})();
