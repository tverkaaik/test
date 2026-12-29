/* =====================================================================
   DE LIJST MET OPDRACHTEN  -  DIT BESTAND PAS JE ZELF AAN
   =====================================================================
   Een opdracht toevoegen:
     1. Zet het HTML-bestand van de opdracht in dezelfde map als dit bestand.
     2. Kopieer hieronder een heel blok, van { tot en met },
     3. Plak het onder het vorige blok en vul je eigen gegevens in.

   titel         de naam die leerlingen zien
   bestand       de precieze bestandsnaam, ook met dezelfde hoofdletters
                 Nog geen bestand? Laat '' staan. Dan staat er ‘Binnenkort’ en kun je er niet op klikken.
   onderwerp     het kopje waar de opdracht onder komt; een nieuw kopje typ je gewoon
   klas          '4 havo', of voor meer klassen: ['4 havo', '4 vwo']
                 Hiermee kiest de site de pagina: mavo, havo of vwo.
                 Staat er geen niveau bij, dan komt de opdracht op alle drie.
                 Vul alleen de klas in waar de stof bij hoort. Wat bij 4 havo staat, verschijnt
                 vanzelf ook onder de knop 5 havo, en 3 mavo ook onder 4 mavo (als voorkennis).
                 Zo staat 4 vwo ook onder 5 en 6 vwo, en 5 vwo ook onder 6 vwo.
   omschrijving  een of twee zinnen

   Let op:
     - Achter elk blok staat een komma:  },
     - Een apostrof in je tekst schrijf je als ’ en niet als '
     - {H2O} wordt een formule met kleine cijfers (H₂O)
     - Zet hier nooit een docentbestand met antwoorden in, en upload dat ook niet.
   ===================================================================== */

const OPDRACHTEN = [

  {
    titel: 'Veiligheid',
    bestand: 'veiligheid.html',
    onderwerp: 'Practicum en onderzoek',
    klas: '3 havo',
    omschrijving: 'Maak etiketten met gevarenpictogrammen, zoek de fouten in een practicumlokaal en bedien zelf een brander. Met exitticket.'
  },

  {
    titel: 'Onderzoek doen',
    bestand: 'onderzoek-doen.html',
    onderwerp: 'Practicum en onderzoek',
    klas: '3 havo',
    omschrijving: 'Leer de stappen van een onderzoek, houd handelingen, waarnemingen en conclusies uit elkaar en zoek met proeven en een naslagboek uit wat een onbekend wit poeder is. Met exitticket.'
  },

  {
    titel: 'Soorten mengsels',
    bestand: 'soorten-mengsels.html',
    onderwerp: 'Stoffen en mengsels',
    klas: '3 havo',
    omschrijving: 'Herken oplossing, suspensie, emulsie, rook, nevel en schuim, test of je door een mengsel heen kunt lezen en ontdek wat een emulgator doet. Met exitticket.'
  },

  {
    titel: 'Het periodiek systeem',
    bestand: 'periodiek-systeem.html',
    onderwerp: 'Bouw van stoffen',
    klas: '3 havo',
    omschrijving: 'Ontdek wat atomen, moleculen en symbolen zijn, zoek de weg in het periodiek systeem en voorspel eigenschappen van stoffen. Met exitticket.'
  },

  {
    titel: 'Atoombouw',
    bestand: 'atoombouw.html',
    onderwerp: 'Bouw van stoffen',
    klas: '3 havo',
    omschrijving: 'Vergelijk atoommodellen, schiet deeltjes op goud, bouw zelf atomen en reken met isotopen en de relatieve atoommassa. Met exitticket.'
  },

  {
    titel: 'Reactievergelijkingen',
    bestand: 'reactievergelijkingen-havo.html',
    onderwerp: 'Chemische reacties',
    klas: '3 havo',
    omschrijving: 'Koppel getekende deeltjes aan de getallen en symbolen in een vergelijking, maak vergelijkingen kloppend en stel ze zelf op uit een tekst. Met exitticket.'
  },

  {
    titel: 'Rekenen met massaverhoudingen',
    bestand: 'massaverhoudingen-havo.html',
    onderwerp: 'Chemische reacties',
    klas: '3 havo',
    omschrijving: 'Reken kruislings met een massaverhouding, leid er zelf een af uit metingen en bereken wat er overblijft. Met verdieping over reactievergelijkingen en exitticket.'
  },

  {
    titel: 'Verbrandingsreacties',
    bestand: 'verbrandingen.html',
    onderwerp: 'Chemische reacties',
    klas: '3 havo',
    omschrijving: 'Steek een vuur aan en doof het weer, kies het juiste blusmiddel, toon verbrandingsproducten aan en stel vergelijkingen op van volledige en onvolledige verbrandingen. Met exitticket.'
  },

  {
    titel: 'Ontledingsreacties',
    bestand: 'ontledingsreacties.html',
    onderwerp: 'Chemische reacties',
    klas: '3 havo',
    omschrijving: 'Laat moleculen uiteenvallen met warmte, stroom of licht, onderzoek of dat energie kost of oplevert, zoek uit welk gas er ontstaat en stel de vergelijking op. Met exitticket.'
  },

  {
    titel: 'Reagentia',
    bestand: '',
    onderwerp: 'Analyse',
    klas: '3 havo',
    omschrijving: ''
  },

  {
    titel: 'Chromatografie',
    bestand: 'chromatografie.html',
    onderwerp: 'Analyse',
    klas: '3 havo',
    omschrijving: 'Laat inkt en limonade uit elkaar lopen op papier, zoek uit met welke pen een briefje is geschreven, reken met Rf-waarden en maak kleurloze stoffen zichtbaar. Met exitticket.'
  },

  {
    titel: 'Naamgeving koolwaterstoffen 1',
    bestand: 'naamgeving-koolwaterstoffen-havo3.html',
    onderwerp: 'Koolstofchemie',
    klas: '3 havo',
    omschrijving: 'Schrijf structuurformules, zoek de langste keten en geef alkanen, alkenen, alkylgroepen, halogeenalkanen en alcoholen een systematische naam. Met exitticket.'
  },

  {
    titel: 'De mol',
    bestand: 'mol.html',
    onderwerp: 'Rekenen aan reacties',
    klas: '4 havo',
    omschrijving: 'Reken om tussen mol, aantal deeltjes, gram en volume, en ontdek wat er met het aantal mol gebeurt in een reactie. Met verdieping en exitticket.'
  },

  {
    titel: 'Molverhouding',
    bestand: 'molverhouding.html',
    onderwerp: 'Rekenen aan reacties',
    klas: '4 havo',
    omschrijving: 'Lees de molverhouding af en reken van mol naar mol, van gram naar gram en met overmaat. Met exitticket.'
  },

  {
    titel: 'Atoombinding',
    bestand: 'atoombinding.html',
    onderwerp: 'Moleculaire stoffen',
    klas: '4 havo',
    omschrijving: 'Breng atomen bij elkaar tot ze een elektronenpaar delen, bouw moleculen met enkele, dubbele en drievoudige bindingen en breek ze weer af in een reactie. Met exitticket.'
  },

  {
    titel: 'Vanderwaalsbinding',
    bestand: 'vanderwaalsbinding.html',
    onderwerp: 'Moleculaire stoffen',
    klas: '4 havo',
    omschrijving: 'Breng stoffen aan de kook, schuif moleculen tegen elkaar aan en verklaar kookpunten met de massa en de vorm van moleculen. Met exitticket.'
  },

  {
    titel: 'Polaire atoombinding',
    bestand: 'polaire-atoombinding.html',
    onderwerp: 'Moleculaire stoffen',
    klas: '4 havo',
    omschrijving: 'Zie welk atoom het hardst aan een elektronenpaar trekt en zet zelf δ+ en δ− in een molecuul. Met verdieping over elektronegativiteit en exitticket.'
  },

  {
    titel: 'Waterstofbruggen',
    bestand: 'waterstofbruggen.html',
    onderwerp: 'Moleculaire stoffen',
    klas: '4 havo',
    omschrijving: 'Teken waterstofbruggen tussen moleculen, voorspel welke stof het eerst kookt en ontdek waarom ijs drijft. Met exitticket.'
  },

  {
    titel: 'Oplosbaarheid',
    bestand: 'oplosbaarheid.html',
    onderwerp: 'Moleculaire stoffen',
    klas: '4 havo',
    omschrijving: 'Voorspel of vloeistoffen mengen, herken troebele mengsels en onderzoek hoeveel er oplost in koud en warm water. Met exitticket.'
  },

  {
    titel: 'Bindingen en oplosbaarheid',
    bestand: 'bindingen.html',
    onderwerp: 'Moleculaire stoffen',
    klas: '4 havo',
    omschrijving: 'Verklaar kookpunten met vanderwaalsbindingen en waterstofbruggen, herken polaire atoombindingen en voorspel of stoffen mengen of oplossen. Met exitticket.'
  },

  {
    titel: 'Naamgeving koolwaterstoffen 2',
    bestand: 'naamgeving-koolwaterstoffen.html',
    onderwerp: 'Koolstofchemie',
    klas: '4 havo',
    omschrijving: 'Schrijf structuurformules op drie manieren en geef carbonzuren, aminen en esters een naam. Met exitticket.'
  },

  {
    titel: 'Reactie-energie',
    bestand: 'reactie-energie.html',
    onderwerp: 'Reacties en energie',
    klas: '5 havo',
    omschrijving: 'Herken exotherme en endotherme reacties, lees en maak energiediagrammen, onderzoek wat een katalysator doet en bereken het rendement. Met exitticket.'
  },

  {
    titel: 'Reactiewarmte',
    bestand: 'reactiewarmte.html',
    onderwerp: 'Reacties en energie',
    klas: '5 havo',
    omschrijving: 'Bereken de reactiewarmte met vormingswarmten, reken om naar per mol en per gram en bepaal hoeveel brandstof je nodig hebt om water te verwarmen. Met verdieping en exitticket.'
  },

  {
    titel: 'Kraken',
    bestand: 'kraken.html',
    onderwerp: 'Koolstofchemie',
    klas: '5 havo',
    omschrijving: 'Breek zelf koolstofketens, stel kraakvergelijkingen op en voorspel welke alkanen en alkenen ontstaan. Met verdieping en exitticket.'
  },

  {
    titel: 'Biochemie',
    bestand: 'biochemie.html',
    onderwerp: 'Koolstofchemie',
    klas: '5 havo',
    omschrijving: 'Bouw en splits koolhydraten, vetten en eiwitten, lees hun structuurformules en ontdek wanneer een enzym werkt. Met verdieping over DNA en exitticket.'
  },

  {
    titel: 'Kunststoffen',
    bestand: 'kunststoffen-havo.html',
    onderwerp: 'Koolstofchemie',
    klas: '5 havo',
    omschrijving: 'Bouw zelf stukjes additie- en condensatiepolymeer, leid de monomeren af en verklaar waarom een kunststof smelt, veert of buigt. Met exitticket.'
  },

  {
    titel: 'Chemisch evenwicht',
    bestand: 'evenwichten.html',
    onderwerp: 'Evenwichten',
    klas: '4 havo',
    omschrijving: 'Zie een evenwicht ontstaan, bepaal of het links of rechts ligt, reken eraan en maak het aflopend door een stof weg te halen. Met verdieping en exitticket.'
  },

  {
    titel: 'Formules en vergelijkingen van zouten',
    bestand: 'zouten.html',
    onderwerp: 'Zouten',
    klas: '4 havo',
    omschrijving: 'Stel formules op van zouten, dubbelzouten en zouthydraten, schrijf oplos- en indampvergelijkingen en voorspel neerslagreacties. Met exitticket.'
  },

  {
    titel: 'Molariteit van ionen in zoutoplossingen',
    bestand: 'molariteit-zoutoplossingen.html',
    onderwerp: 'Zouten',
    klas: '4 havo',
    omschrijving: 'Bereken de molariteit van een zoutoplossing en van de ionen daarin, vanuit mol of gram. Met exitticket.'
  },

  {
    titel: 'Zuurgraad en pH',
    bestand: 'ph-schaal-havo3.html',
    onderwerp: 'Zuren en basen',
    klas: '3 havo',
    omschrijving: 'Bepaal of een oplossing zuur, neutraal of basisch is, kies een schoonmaakmiddel, onderzoek wat verdunnen doet en meet de pH met pH-papier. Met exitticket.'
  },

  {
    titel: 'De pH-schaal',
    bestand: 'ph-schaal.html',
    onderwerp: 'Zuren en basen',
    klas: '4 havo',
    omschrijving: 'Meet de pH met indicatoren en reken om tussen [H⁺] en pH. Met exitticket.'
  },

  {
    titel: 'Zuren',
    bestand: 'zuren.html',
    onderwerp: 'Zuren en basen',
    klas: '4 havo',
    omschrijving: 'Bekijk wat zuren in water doen, stel vergelijkingen op met zuurresten en reken van molariteit of gram zuur naar pH. Met exitticket.'
  },

  {
    titel: 'Basen',
    bestand: 'basen.html',
    onderwerp: 'Zuren en basen',
    klas: '4 havo',
    omschrijving: 'Ontdek wat basen in water doen, stel vergelijkingen op en reken met [OH⁻], pOH en pH. Met exitticket.'
  },

  {
    titel: 'Zuur-basereacties',
    bestand: 'zuur-basereacties.html',
    onderwerp: 'Zuren en basen',
    klas: '4 havo',
    omschrijving: 'Herken zuur-basereacties en wijs aan welk deeltje het zuur is en welk de base. Met verdieping over sterke en zwakke zuren en basen en exitticket.'
  },

  {
    titel: 'Zuur-basetitraties',
    bestand: 'zuur-basetitraties.html',
    onderwerp: 'Zuren en basen',
    klas: '4 havo',
    omschrijving: 'Voer zelf een titratie uit met buret en indicator en bereken de molariteit of het gehalte. Met exitticket.'
  },

  {
    titel: 'Redoxreacties',
    bestand: 'redoxreacties.html',
    onderwerp: 'Redox',
    klas: '5 havo',
    omschrijving: 'Herken redoxreacties, stel ze op uit halfreacties en bekijk hoe een batterij, een brandstofcel en een accu werken. Met exitticket.'
  },

  /* ----- vwo ----- */

  {
    titel: 'Reagentia',
    bestand: '',
    onderwerp: 'Analyse',
    klas: '3 vwo',
    omschrijving: ''
  },

  {
    titel: 'Zuur-basetitraties',
    bestand: 'zuur-basetitraties-vwo.html',
    onderwerp: 'Analyse',
    klas: '5 vwo',
    omschrijving: 'Titreer zelf een zuur of een base, lees titratiecurven, kies de juiste indicator en reken aan verdunningen en terugtitraties. Met verdieping en exitticket.'
  },

  {
    titel: 'Zouten',
    bestand: 'zouten-vwo.html',
    onderwerp: 'Zouten',
    klas: '4 vwo',
    omschrijving: 'Stel formules en namen van zouten op, los dubbelzouten en onbekende ionen op met een ladingsbalans. Met exitticket.'
  },

  {
    titel: 'Kristalwater',
    bestand: 'kristalwater-vwo.html',
    onderwerp: 'Zouten',
    klas: '4 vwo',
    omschrijving: 'Geef zouthydraten een formule en een naam, volg hoe ze water opnemen en afstaan en verwarm een hydraat op de balans om het aantal watermoleculen te berekenen. Met exitticket.'
  },

  {
    titel: 'Zoutoplossingen',
    bestand: 'zoutoplossingen-vwo.html',
    onderwerp: 'Zouten',
    klas: '4 vwo',
    omschrijving: 'Los zouten op en damp ze weer in, stel oplosvergelijkingen op en bereken de molariteit van ionen, ook na verdunnen en mengen. Met exitticket.'
  },

  {
    titel: 'Neerslagreacties',
    bestand: 'neerslagreacties-vwo.html',
    onderwerp: 'Zouten',
    klas: '4 vwo',
    omschrijving: 'Voorspel neerslagen, haal ionen uit water, maak zelf zouten, zoek uit wat er in onbekende buizen zit en reken met overmaat. Met exitticket.'
  },

  {
    titel: 'Naamgeving koolwaterstoffen',
    bestand: 'naamgeving-koolwaterstoffen-vwo.html',
    onderwerp: 'Koolstofchemie',
    klas: '4 vwo',
    omschrijving: 'Teken zelf structuurformules, ga op isomerenjacht en geef een systematische naam aan ringen, aromaten, esters en stoffen met meer karakteristieke groepen. Met exitticket.'
  },

  {
    titel: 'Evenwichten',
    bestand: 'evenwichten-vwo.html',
    onderwerp: 'Evenwichten',
    klas: '4 vwo',
    omschrijving: 'Zie hoe een evenwicht ontstaat, onderzoek oplosevenwichten en verdelingsevenwichten en stel zelf een evenwichtsvoorwaarde op. Met exitticket.'
  },

  {
    titel: 'Rekenen aan evenwichten',
    bestand: 'evenwichten-rekenen-vwo.html',
    onderwerp: 'Evenwichten',
    klas: '4 vwo',
    omschrijving: 'Bereken K met een tabel en bereken concentraties met K, ook met oplosbaarheidsproducten en de abc-formule. Met exitticket.'
  },

  {
    titel: 'Evenwichten verstoren',
    bestand: 'evenwichten-verstoren-vwo.html',
    onderwerp: 'Evenwichten',
    klas: '4 vwo',
    omschrijving: 'Verander een concentratie, het volume of de temperatuur, voorspel welke kant het evenwicht op schuift en kies de beste omstandigheden voor een fabriek. Met exitticket.'
  },

  {
    titel: 'Zuren en zure oplossingen',
    bestand: 'zuren-vwo.html',
    onderwerp: 'Zuren en Basen',
    klas: '5 vwo',
    omschrijving: 'Sluit een onbekende pH in met indicatoren, zie het verschil tussen sterke en zwakke zuren, stel vergelijkingen op met water en ontdek welke ionen een zuur zijn. Met exitticket.'
  },

  {
    titel: 'Basen en basische oplossingen',
    bestand: 'basen-vwo.html',
    onderwerp: 'Zuren en Basen',
    klas: '5 vwo',
    omschrijving: 'Herken sterke en zwakke basen, voorspel of een zout een basische oplossing geeft en noteer oplossingen zoals natronloog en ammonia goed. Met exitticket.'
  },

  {
    titel: 'Rekenen aan pH',
    bestand: 'ph-berekeningen-vwo.html',
    onderwerp: 'Zuren en Basen',
    klas: '5 vwo',
    omschrijving: 'Bereken de pH van sterke en zwakke zuren en basen, ook na verdunnen en mengen, en reken terug van pH naar molariteit. Met exitticket.'
  },

  {
    titel: 'Zuur-basereacties',
    bestand: 'zuur-basereacties-vwo.html',
    onderwerp: 'Zuren en Basen',
    klas: '5 vwo',
    omschrijving: 'Volg een proton van zuur naar base, voorspel met de tabel of een reactie verloopt en stel vergelijkingen op, ook met vaste stoffen, gassen en meerwaardige zuren en basen. Met verdieping en exitticket.'
  },

  /* ----- mavo ----- */

  {
    titel: 'Stofeigenschappen',
    bestand: 'stofeigenschappen.html',
    onderwerp: 'Stoffen en scheiden',
    klas: '3 mavo',
    omschrijving: 'Zoek met proeven uit welke stof je hebt, herken stoffen aan hun kookpunt en dichtheid, reken eenheden om en voorspel of iets drijft of zinkt. Met exitticket.'
  },

  {
    titel: 'Fase-overgangen',
    bestand: 'fase-overgangen.html',
    onderwerp: 'Stoffen en scheiden',
    klas: '3 mavo',
    omschrijving: 'Benoem de overgangen tussen vast, vloeibaar en gas, reken om tussen graden Celsius en kelvin en lees smelt- en kookpunten af uit een diagram.'
  },

  {
    titel: 'Mengsels',
    bestand: 'mengsels.html',
    onderwerp: 'Stoffen en scheiden',
    klas: '3 mavo',
    omschrijving: 'Herken oplossingen, suspensies, emulsies en andere mengsels en kies een passende scheidingsmethode. Reken ook met massapercentage, volumepercentage en oplosbaarheid.'
  },

  {
    titel: 'Scheiden',
    bestand: 'scheiden.html',
    onderwerp: 'Stoffen en scheiden',
    klas: '3 mavo',
    omschrijving: 'Kies bij elk mengsel een passende scheidingsmethode, zoals filtreren, extraheren of destilleren, en leg uit waarom die werkt.'
  },

  {
    titel: 'Reactiesnelheid',
    bestand: 'reactiesnelheid.html',
    onderwerp: 'Van grondstof naar product',
    klas: '3 mavo',
    omschrijving: 'Voorspel of een reactie sneller of langzamer gaat als je iets verandert, zoals de temperatuur, de concentratie of de verdelingsgraad.'
  },

  {
    titel: 'Rekenen met massaverhoudingen',
    bestand: 'massaverhoudingen.html',
    onderwerp: 'Van grondstof naar product',
    klas: '3 mavo',
    omschrijving: 'Bereken met een verhoudingstabel hoeveel stof er reageert of ontstaat en ontdek welke stof in overmaat is.'
  },

  {
    titel: 'Blokschema’s',
    bestand: 'blokschemas.html',
    onderwerp: 'Van grondstof naar product',
    klas: '3 mavo',
    omschrijving: 'Lees in een blokschema hoe een fabriek een product maakt en teken zelf een schema met de juiste stoffen bij de pijlen.'
  },

  {
    titel: 'Moleculen',
    bestand: 'moleculen.html',
    onderwerp: 'Deeltjes en straling',
    klas: '3 mavo',
    omschrijving: 'Bekijk hoe moleculen zich gedragen in een vaste stof, een vloeistof en een gas en herken zuivere stoffen en mengsels in tekeningen.'
  },

  {
    titel: 'Atomen',
    bestand: 'atomen.html',
    onderwerp: 'Deeltjes en straling',
    klas: '3 mavo',
    omschrijving: 'Zoek atoomsoorten op in het periodiek systeem, bepaal het aantal protonen, neutronen en elektronen en vergelijk isotopen.'
  },

  {
    titel: 'Straling',
    bestand: 'straling.html',
    onderwerp: 'Deeltjes en straling',
    klas: '3 mavo',
    omschrijving: 'Vergelijk alfa-, bèta- en gammastraling, bekijk waar straling voor wordt gebruikt en bedenk hoe je jezelf ertegen beschermt.'
  },

  {
    titel: 'Chemische reacties',
    bestand: 'chemische-reacties.html',
    onderwerp: 'Reacties en formules',
    klas: '3 mavo',
    omschrijving: 'Bepaal of er een chemische reactie plaatsvindt, stel reactieschema’s op en herken ontledings-, verbrandings- en vormingsreacties.'
  },

  {
    titel: 'Molecuulformules',
    bestand: 'molecuulformules.html',
    onderwerp: 'Reacties en formules',
    klas: '3 mavo',
    omschrijving: 'Tel atomen in formules zoals {H2O} en {CO2}, zet namen om in formules en geef moleculaire stoffen hun systematische naam.'
  },

  {
    titel: 'Reactievergelijkingen',
    bestand: 'reactievergelijkingen.html',
    onderwerp: 'Reacties en formules',
    klas: '3 mavo',
    omschrijving: 'Schrijf een reactie op in formules en maak de vergelijking stap voor stap kloppend.'
  },

  {
    titel: 'Reagentia',
    bestand: '',
    onderwerp: 'Analyse',
    klas: '3 mavo',
    omschrijving: ''
  },

  {
    titel: 'Fossiele brandstoffen',
    bestand: 'fossiele-brandstoffen.html',
    onderwerp: 'Brandstoffen en kunststoffen',
    klas: '3 mavo',
    omschrijving: 'Volg aardolie van bron tot product: scheiden in fracties, alkanen herkennen en grote moleculen kraken.'
  },

  {
    titel: 'Kunststoffen',
    bestand: 'kunststoffen.html',
    onderwerp: 'Brandstoffen en kunststoffen',
    klas: '3 mavo',
    omschrijving: 'Maak van monomeren een polymeer, vergelijk thermoplasten met thermoharders en bekijk wat er met plastic afval kan gebeuren.'
  },

  {
    titel: 'Verbrandingsreacties',
    bestand: 'verbrandingsreacties-mavo.html',
    onderwerp: 'Verbrandingen',
    klas: '4 mavo',
    omschrijving: 'Ontdek wanneer een vlam koolstofmono-oxide en roet maakt, stel de vergelijkingen op, benoem oxiden en toon verbrandingsproducten aan. Met exitticket.'
  },

  {
    titel: 'Branden blussen',
    bestand: 'branden-blussen.html',
    onderwerp: 'Verbrandingen',
    klas: '4 mavo',
    omschrijving: 'Steek stoffen aan in een oven, doof een kaars op vier manieren, kies het juiste blusmiddel en zoek uit wanneer aardgas ontploft. Met exitticket.'
  },

  {
    titel: 'Milieu-effecten',
    bestand: 'milieu-effecten.html',
    onderwerp: 'Verbrandingen',
    klas: '4 mavo',
    omschrijving: 'Ontdek welke stoffen er uit een schoorsteen komen, red een meer van zure regen, maak smog boven een stad en zet een deken van broeikasgassen om de aarde. Met exitticket.'
  },

  {
    titel: 'Rekenen aan reacties',
    bestand: 'rekenen-aan-reacties.html',
    onderwerp: 'Rekenen aan hoeveelheden',
    klas: '4 mavo',
    omschrijving: 'Bereken molecuulmassa’s, maak van een vergelijking een massaverhouding en reken met een vast stappenplan uit hoeveel stof je nodig hebt, hoeveel er ontstaat en wat er overblijft. Met exitticket.'
  },

  {
    titel: 'Water',
    bestand: 'water-mavo.html',
    onderwerp: 'Water',
    klas: '4 mavo',
    omschrijving: 'Reis mee met een waterdruppel, los zout op tot het niet meer past, reken met concentratie en hardheid en ontdek hoe zeep vet laat verdwijnen. Met exitticket.'
  },

  {
    titel: 'Zouten',
    bestand: 'zouten-mavo.html',
    onderwerp: 'Zouten',
    klas: '4 mavo',
    omschrijving: 'Herken zouten, geef namen en formules, laat zouten oplossen en neerslaan, maak zelf een zout, toon ionen aan en maak hard water zachter. Met exitticket.'
  },

  {
    titel: 'Zuren en basen',
    bestand: 'zuren-basen-mavo.html',
    onderwerp: 'Zuren en basen',
    klas: '4 mavo',
    omschrijving: 'Verdun oplossingen, laat indicatoren van kleur veranderen, neutraliseer een zuur met opgeloste en vaste basen, breng afvalwater op de goede pH en voer zelf een titratie uit. Met exitticket.'
  },

  {
    titel: 'Delfstoffen en metalen',
    bestand: 'metalen-mavo.html',
    onderwerp: 'Onze aarde',
    klas: '4 mavo',
    omschrijving: 'Herken metalen, laat een spijker roesten, maak legeringen, win ijzer in een hoogoven en aluminium met elektrolyse, maak een ets en reken met ertsen en de ADI. Met exitticket.'
  },

  {
    titel: 'Waterzuivering',
    bestand: 'waterzuivering-mavo.html',
    onderwerp: 'Onze aarde',
    klas: '4 mavo',
    omschrijving: 'Kies bij vuil water de goede scheidingsmethode, maak drinkwater uit een rivier, uit de grond en uit de zee, controleer of het schoon genoeg is en draai een dienst in een rioolwaterzuivering. Met exitticket.'
  },

];
