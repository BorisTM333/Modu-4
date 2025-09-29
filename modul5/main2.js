function zadanie3_JS() {
    console.log('--- WYNIKI ZADANIA 1 (Moduł 2) ---');
    let profilUzytkownika = {
        Imie: "Katarzyna",
        Nazwisko: "Nowak",
        Wiek: 25,
        Miasto: "Kraków",
        Zawod: "Programistka"
    };

    console.log('1. Cały obiekt:', profilUzytkownika);

    profilUzytkownika.Wiek = 26;
    console.log('2. Wiek zmieniony na:', profilUzytkownika.Wiek);

    profilUzytkownika["Miasto"] = "Warszawa";
    console.log('3. Miasto zmienione na:', profilUzytkownika["Miasto"]);

    profilUzytkownika.email = "katarzyna@example.com";
    console.log('4. Nowa właściwość email:', profilUzytkownika.email);

    console.log('\n5. Wyświetlenie właściwości (obie notacje):');
    console.log(`Imię (Kropkowa): ${profilUzytkownika.Imie}`);
    console.log(`Nazwisko (Nawiasowa): ${profilUzytkownika["Nazwisko"]}`);
    console.log(`Wiek (Kropkowa): ${profilUzytkownika.Wiek}`);
    console.log(`Miasto (Nawiasowa): ${profilUzytkownika["Miasto"]}`);
    console.log(`Zawód (Kropkowa): ${profilUzytkownika.Zawod}`);
    console.log(`Email (Nawiasowa): ${profilUzytkownika["email"]}`);

    return profilUzytkownika;
}

let stanMagazynu = {
    nazwa: "Laptop Gamingowy",
    cena: 4500,
    kategoria: "Elektronika",
    dostepnosc: true,
    ilosc: 15
};

function wyswietlWlasciwosc(obiekt, nazwaPola) {
    if (nazwaPola in obiekt) {
        return `Właściwość "${nazwaPola}": ${obiekt[nazwaPola]} (Typ: ${typeof obiekt[nazwaPola]})`;
    } else {
        return `BŁĄD: Właściwość "${nazwaPola}" nie istnieje w obiekcie.`;
    }
}

function aktualizujWlasciwosc(obiekt, nazwa, wartosc) {
    if (nazwa in obiekt) {
        obiekt[nazwa] = wartosc;
        return `OK: Zaktualizowano ${nazwa} na: ${wartosc}.`;
    } else {
        obiekt[nazwa] = wartosc;
        return `OSTRZEŻENIE: Właściwość ${nazwa} nie istniała, została dodana z wartością: ${wartosc}.`;
    }
}

function generujRaport(obiekt, listaPol) {
    let raport = '--- RAPORT PRODUKTU ---\n';

    if (!Array.isArray(listaPol) || listaPol.length === 0) {
        raport += 'BŁĄD: Lista pól do raportu jest pusta lub niepoprawna.';
        return raport;
    }

    listaPol.forEach(pole => {
        raport += wyswietlWlasciwosc(obiekt, pole) + '\n';
    });

    raport += '-----------------------\n';
    return raport;
}

function demonstracjaMagazynu() {
    console.log('--- DEMONSTRACJA ZARZĄDZANIA MAGAZYNEM ---');
    console.log('STAN POCZĄTKOWY:', stanMagazynu);

    console.log('\n[Wyświetlenie]:', wyswietlWlasciwosc(stanMagazynu, 'cena'));

    console.log('[Walidacja Braku]:', wyswietlWlasciwosc(stanMagazynu, 'kolor'));

    console.log('\n[Aktualizacja]:', aktualizujWlasciwosc(stanMagazynu, 'ilosc', 10));

    console.log('[Dodanie]:', aktualizujWlasciwosc(stanMagazynu, 'kodSKU', 'LG4500A'));

    const polaDoRaportu = ['nazwa', 'ilosc', 'cena', 'kodSKU', 'nieznanePole'];
    console.log('\n[Generowanie Raportu]:');
    console.log(generujRaport(stanMagazynu, polaDoRaportu));

    console.log('STAN KOŃCOWY:', stanMagazynu);
}