function zadanie1_JS() {
    let dane = 'JavaScript';

    console.log('1. PRZEWIDYWANIE: string = JavaScript');
    console.log('1.', typeof dane, '=', dane);

    dane = 2024;

    console.log('2. PRZEWIDYWANIE: number = 2024');
    console.log('2.', typeof dane, '=', dane);

    dane = true;

    console.log('3. PRZEWIDYWANIE: boolean = true');
    console.log('3.', typeof dane, '=', dane);

    dane = null;

    console.log('4. PRZEWIDYWANIE: object = null (Historyczny błąd JS)');
    console.log('4.', typeof dane, '=', dane);

    let nowaZmienna;

    console.log('5. PRZEWIDYWANIE: undefined = undefined');
    console.log('5.', typeof nowaZmienna, '=', nowaZmienna);
}

function sprawdzTypDanych(wartosc, oczekiwanyTyp) {
    return typeof wartosc === oczekiwanyTyp;
}

function walidujTekst(tekst) {
    if (tekst === null) {
        return { status: 'OK', komunikat: 'Pole opcjonalne (null).' };
    }
    if (typeof tekst === 'undefined') {
        return { status: 'BŁĄD', komunikat: 'Pole niezainicjalizowane (undefined).' };
    }
    if (sprawdzTypDanych(tekst, 'string') && tekst.trim().length > 0) {
        return { status: 'OK', komunikat: 'Poprawny tekst.' };
    }
    return { status: 'BŁĄD', komunikat: 'Wymagany niepusty tekst (string).' };
}

function walidujLiczbe(liczba) {
    if (sprawdzTypDanych(liczba, 'number') && !isNaN(liczba)) {
        return { status: 'OK', komunikat: 'Poprawna liczba.' };
    }
    if (sprawdzTypDanych(liczba, 'string')) {
        const num = Number(liczba);
        if (!isNaN(num) && num > 0) {
            return { status: 'KONWERSJA', komunikat: `Przekonwertowano "${liczba}" na liczbę: ${num}.`, wartosc: num };
        }
    }
    return { status: 'BŁĄD', komunikat: 'Wymagana poprawna liczba (number).' };
}

function walidujBoolean(wartosc) {
    if (sprawdzTypDanych(wartosc, 'boolean')) {
        return { status: 'OK', komunikat: `Poprawna wartość boolean: ${wartosc}.` };
    }
    if (sprawdzTypDanych(wartosc, 'string')) {
        if (wartosc.toLowerCase() === 'true') {
            return { status: 'KONWERSJA', komunikat: `Przekonwertowano "${wartosc}" na boolean: true.`, wartosc: true };
        }
        if (wartosc.toLowerCase() === 'false') {
            return { status: 'KONWERSJA', komunikat: `Przekonwertowano "${wartosc}" na boolean: false.`, wartosc: false };
        }
    }
    return { status: 'BŁĄD', komunikat: 'Wymagana wartość logiczna (boolean).' };
}

function walidujFormularz(formularz) {
    console.log('--- WALIDACJA FORMULARZA ---');
    let wyniki = {};

    wyniki.imie = walidujTekst(formularz.imie);
    console.log(`Imię: Typ=${typeof formularz.imie}, Wartość=${formularz.imie} ->`, wyniki.imie.komunikat);

    wyniki.wiek = walidujLiczbe(formularz.wiek);
    console.log(`Wiek: Typ=${typeof formularz.wiek}, Wartość=${formularz.wiek} ->`, wyniki.wiek.komunikat);

    wyniki.zgoda = walidujBoolean(formularz.zgoda);
    console.log(`Zgoda: Typ=${typeof formularz.zgoda}, Wartość=${formularz.zgoda} ->`, wyniki.zgoda.komunikat);

    wyniki.wiadomosc = walidujTekst(formularz.wiadomosc);
    console.log(`Wiadomość: Typ=${typeof formularz.wiadomosc}, Wartość=${formularz.wiadomosc} ->`, wyniki.wiadomosc.komunikat);

    wyniki.niezainicjalizowane = walidujTekst(formularz.niezainicjalizowane);
    console.log(`Niezainicjalizowane: Typ=${typeof formularz.niezainicjalizowane}, Wartość=${formularz.niezainicjalizowane} ->`, wyniki.niezainicjalizowane.komunikat);

    return wyniki;
}

function demonstracjaWalidacji() {
    const formularz1 = {
        imie: 'Anna',
        wiek: 30,
        zgoda: true,
        wiadomosc: 'Wiadomosc testowa',
        niezainicjalizowane: undefined
    };

    const formularz2 = {
        imie: '',
        wiek: '25',
        zgoda: 'True',
        wiadomosc: null,
    };

    console.log('\n--- SCENARIUSZ 1: Poprawne dane ---');
    walidujFormularz(formularz1);

    console.log('\n--- SCENARIUSZ 2: Błędy i konwersje ---');
    walidujFormularz(formularz2);
}