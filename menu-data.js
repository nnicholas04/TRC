/*
  GUIDA RAPIDA ALLE MODIFICHE:
  - Ogni prodotto può avere: nome, prezzo, descrizione, varianti (solo i campi che servono).
  - Per andare a capo nella descrizione usa <br>
  - Per nascondere temporaneamente un piatto senza cancellarlo, racchiudilo tra /* e */

const menuData = [
    {
        id: "food",
        titolo: "Food",
        icona: "fa-hamburger",
        nota: "*doppio hamburger / cotoletta + € 3,00",
        prodotti: [
            {
                nome: "CLASSIC ROCK",
                prezzo: "€ 7,00",
                descrizione: "hamburger / cotoletta *, pomodoro, insalata iceberg, cheddar, ketchup, maionese"
            },
            {
                nome: "DEMON FIRE",
                prezzo: "€ 8,00",
                descrizione: "hamburger / cotoletta *, pomodoro, insalata iceberg, scamorza affumicata, cipolla rossa, ‘nduja, salsa barbecue"
            },
            {
                nome: "VERTIGO",
                prezzo: "€ 7,00",
                descrizione: "hamburger *, bacon, cheddar, ketchup, maionese"
            },
            {
                nome: "SOUL CHICKEN",
                prezzo: "€ 7,00",
                descrizione: "cotoletta *, insalata iceberg, cheddar, maionese"
            },
            {
                nome: "MAGNOLIA",
                prezzo: "€ 7,00",
                descrizione: "hamburger / cotoletta *, insalata iceberg, parmigiano, maionese, salsa d’aceto balsamico"
            },
            {
                nome: "MOTHER",
                prezzo: "€ 8,00",
                descrizione: "hamburger / cotoletta *, pancetta, gorgonzola, salsa di peperoncini, granella di noci"
            },
            {
                nome: "SUPERSONIC",
                prezzo: "€ 7,00",
                descrizione: "hamburger / cotoletta *, rucola, salame, cipolla croccante, emmental, salsa boscaiola"
            },
            {
                nome: "PSYCHO KILLER",
                prezzo: "€ 9,00",
                descrizione: "hamburger / cotoletta *, radicchio, scamorza affumicata, patate rustiche, pomodoro, salsa d’aceto balsamico, senape, maionese<br>servito con patate rustiche"
            },
            {
                nome: "ALABAMA",
                prezzo: "€ 9,00",
                descrizione: "hamburger / cotoletta *, rucola, bacon, cheddar, cipolla croccante, crema di peperoni secchi, salsa di cipolle rosse, mostarda al miele"
            },
            {
                nome: "PIG",
                prezzo: "€ 9,00",
                descrizione: "porchetta, scamorza affumicata, cipolla rossa, cavolo rosso, maionese o salsa barbecue"
            },
            {
                nome: "PINK",
                prezzo: "€ 9,00",
                descrizione: "hamburger / cotoletta *, scamorza affumicata, cipolla rossa, insalata iceberg, peperoni grigliati, salsa rosa"
            }
        ]
    },
    {
        id: "sfiziosita",
        titolo: "Sfiziosità",
        icona: "fa-fire",
        prodotti: [
            {
                nome: "HABANERO",
                prezzo: "€ 3,00",
                descrizione: "(porzione da 4)"
            },
            {
                nome: "CROCCHETTE DI PATATE",
                prezzo: "€ 2,50",
                descrizione: "(porzione da 5)"
            },
            {
                nome: "ANELLI DI CIPOLLA",
                prezzo: "€ 3,50",
                descrizione: "(porzione da 5)"
            },
            {
                nome: "MOZZARELLE STICK",
                prezzo: "€ 4,00",
                descrizione: "(porzione da 4)"
            },
            {
                nome: "ALETTE DI POLLO MESSICANE",
                prezzo: "€ 5,00",
                descrizione: "(porzione da 4)"
            },
            {
                nome: "BANDIDOS",
                prezzo: "€ 5,00",
                descrizione: "filetti di pollo<br>(porzione da 5)"
            }
        ]
    },
    {
        id: "birre",
        titolo: "Birre",
        icona: "fa-beer",
        prodotti: [
            {
                nome: "TUCHER PILSENER",
                descrizione: "Tucher Pilsener è una birra a bassa fermentazione, appartenente al segmento Lager. Si caratterizza per il suo stampo tipicamente teutonico, dove l'amaro prevale per la generosa presenza del luppolo: una pils autentica dunque. Consigliata con primi piatti leggeri a base di verdure, carni bianche, formaggi e pizza.",
                varianti: ["0,20 l - € 3,00", "0,30 l - € 4,00", "0,50 l - € 6,50"]
            },
            {
                nome: "CARLSBERG UNFILTERED",
                descrizione: "Carlsberg Unfiltered è una birra Pilsner che non viene sottoposta a processo di filtratura. In questa birra, dall'aspetto dorato e opalescente, si trovano ancora i lieviti rimasti in sospensione durante la fase di maturazione. Questo processo restituisce un aroma maltato più intenso, note di crosta di pane e aromi di luppolo evidenti, che tendono verso l'agrumato.",
                varianti: ["0,25 l - € 3,50", "0,50 l - € 6,50"]
            },
            {
                nome: "BROOKLYN EAST IPA",
                descrizione: "Una birra color ambra, dalla schiuma compatta e persistente. I profumi dei luppoli inglesi e americani regalano sentori erbacei, speziati e agrumati, a cui rispondono le note più calde dei malti, con sensazioni caramellate e di frutta matura, prima che l'amaro dei luppoli prenda il sopravvento lasciando una secchezza finale tipica dello stile.",
                varianti: ["0,25 l - € 5,00", "0,40 l - € 7,50"]
            },
            {
                nome: "KRONENBOURG 1664 BLANC",
                descrizione: "Kronenbourg 1664 Blanc è una birra di frumento leggera, frizzante e rinfrescante caratterizzata da note agrumate e fruttate. Al sorso risulta delicata ed equilibrata, con aromi di pesca bianca, frutta esotica e spezie. Grazie a una miscela di luppoli pregiati e un pizzico di coriandolo, ha una nota speziata e un sottile gusto amaro.",
                varianti: ["0,30 l - € 4,50", "0,50 l - € 7,00"]
            },
            {
                nome: "GRIMBERGEN DOUBLE AMBRÉE",
                descrizione: "La miscela di malti a diversa tostatura dona a questa birra ad alta fermentazione un colore rossastro, quasi mogano, e una schiuma tendente alle tonalità dell'avorio. Il suo profilo organolettico richiama aromi tostati e fruttati con note di caramello, prugne secche, cacao e frutta essiccata.",
                varianti: ["0,25 l - € 4,50", "0,50 l - € 7,50"]
            }
        ]
    },
    {
        id: "cocktail",
        titolo: "Cocktail",
        icona: "fa-cocktail",
        prodotti: [
            { nome: "APEROL SPRITZ", prezzo: "€ 5,00", descrizione: "prosecco, aperol, soda" },
            { nome: "BLUE SPRITZ", prezzo: "€ 5,00", descrizione: "prosecco, blue curaçao, soda" },
            { nome: "NEGRONI", prezzo: "€ 5,00", descrizione: "bitter campari, vermouth rosso, gin" },
            { nome: "MARTINI", prezzo: "€ 5,00", descrizione: "gin, dry vermouth" },
            { nome: "MARGARITA", prezzo: "€ 5,00", descrizione: "tequila, triple sec, lime" },
            { nome: "MOJITO", prezzo: "€ 5,00", descrizione: "rum, lime, menta, zucchero, soda" },
            { nome: "CUBA LIBRE", prezzo: "€ 5,00", descrizione: "rum, coca-cola, lime" },
            { nome: "MOSCOW / LONDON MULE", prezzo: "€ 5,00", descrizione: "vodka / gin, ginger beer, lime" },
            { nome: "GIN / VODKA TONIC", prezzo: "€ 5,00", descrizione: "gin / vodka, acqua tonica" },
            { nome: "GIN / VODKA LEMON", prezzo: "€ 5,00", descrizione: "gin / vodka, soda al limone" },
            { nome: "LONG ISLAND ICED TEA", prezzo: "€ 5,00", descrizione: "gin, rum, vodka, tequila, triple sec, limone, sciroppo di zucchero, coca-cola" },
            { nome: "BLUE LAGOON", prezzo: "€ 5,00", descrizione: "vodka, blue curaçao, limone, sprite, sciroppo di zucchero" },
            { nome: "GIN / VODKA ROSA", prezzo: "€ 5,00", descrizione: "gin / vodka, soda al pompelmo" },
            { nome: "ESPRESSO MARTINI", prezzo: "€ 5,00", descrizione: "vodka, kahlúa, espresso" }
        ]
    },
    {
        id: "liquori",
        titolo: "Liquori, Distillati e Vini",
        etichettaIndice: "Liquori e Vini",
        icona: "fa-wine-glass-alt",
        prodotti: [
            { nome: "AMARI", prezzo: "€ 3,00" },
            { nome: "GRAPPE BIANCHE", prezzo: "€ 3,00" },
            { nome: "GRAPPE BARRICATE", prezzo: "€ 3,00" },
            { nome: "WHISKY", prezzo: "€ 4,00" },
            { nome: "CREMA DI WHISKY", prezzo: "€ 2,50" },
            { nome: "LIMONCELLO", prezzo: "€ 2,50" },
            { nome: "GENZIANA", prezzo: "€ 2,50" },
            { nome: "RATTAFIA", prezzo: "€ 2,50" },
            { nome: "PROSECCO", prezzo: "€ 3,00" },
            { nome: "CALICE DI VINO ROSSO", prezzo: "€ 2,00" }
        ]
    },
    {
        id: "softdrink",
        titolo: "Soft Drink",
        icona: "fa-glass-whiskey",
        prodotti: [
            { nome: "ACQUA", prezzo: "€ 1,00", descrizione: "naturale, frizzante" },
            { nome: "LATTINA", prezzo: "€ 2,00", descrizione: "coca-cola zero, pepsi, pepsi al limone, fanta, sprite" },
            { nome: "SODA MOJITO", prezzo: "€ 2,50", descrizione: "analcolico" },
            { nome: "THE", prezzo: "€ 2,00", descrizione: "limone, pesca" },
            { nome: "ACQUA TONICA", prezzo: "€ 2,50" },
            { nome: "CRODINO", prezzo: "€ 2,50" },
            { nome: "CAFFÈ", prezzo: "€ 1,00" }
        ]
    },
    {
        id: "dessert",
        titolo: "Dessert",
        icona: "fa-ice-cream",
        prodotti: [
            {
                nome: "DUBAI CHOCOLATE",
                prezzo: "€ 5,00",
                descrizione: "semifreddo con cioccolato e pistacchio"
            }
        ]
    }
];