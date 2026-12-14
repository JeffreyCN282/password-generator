import type { Metadata } from 'next';
import Breadcrumbs from '@/components/Breadcrumbs';
import LocalizedPageShell from '@/components/LocalizedPageShell';
import { homeHref } from '@/lib/locale-links';
import { CJK_LOCALES } from '@/lib/cjk-locales';

const baseUrl = 'https://www.generatepasswordto.me';
const LOCALES = ['en', 'uk', 'es', 'fr', 'de', 'it', 'pt', 'ru', 'zh', 'ja', 'pl', 'vi'] as const;
type Locale = (typeof LOCALES)[number];

type StatsCopy = {
  slug: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  home: string;
  lengthTitle: string;
  lengthCols: string[];
  lengthRows: string[][];
  passTitle: string;
  passRows: string[][];
  demandTitle: string;
  demandIntro: string;
  demandRows: string[][];
  methodTitle: string;
  method: string;
  sourcesTitle: string;
  sources: { label: string; href: string }[];
  cta: { label: string; href: string };
};

const SOURCES = [
  { label: 'NIST SP 800-63B: Digital Identity Guidelines', href: 'https://pages.nist.gov/800-63-4/sp800-63b.html' },
  { label: 'OWASP Authentication Cheat Sheet', href: 'https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html' },
  { label: 'EFF, Deep Dive: EFF’s New Wordlists for Random Passphrases', href: 'https://www.eff.org/deeplinks/2016/07/new-wordlists-random-passphrases' },
  { label: 'Have I Been Pwned: Pwned Passwords', href: 'https://haveibeenpwned.com/Passwords' },
];

const COPY: Record<Locale, StatsCopy> = {
  en: {
    slug: 'password-statistics-2026',
    home: 'Home',
    title: 'Password security statistics 2026: entropy, crack time and search demand',
    description: 'Original 2026 data: how password length and passphrase word count translate into entropy and crack time, plus 437 real search queries across 11 languages.',
    h1: 'Password security statistics 2026',
    intro:
      'This page publishes the data behind our generator: how length and word count translate into entropy, how long brute force actually takes against modern hardware, and what people search for across 11 languages. All numbers are reproducible from the formulas below; the query data comes from Google autocomplete collected on 31 October 2026.',
    lengthTitle: 'Random password length vs entropy',
    lengthCols: ['Length', 'Entropy (94-char pool)', 'Offline guesses at 10¹²/s', 'Recommended use'],
    lengthRows: [
      ['8 characters', '~52 bits', '~1 hour', 'Low-value accounts only'],
      ['12 characters', '~79 bits', '~19,000 years', 'Minimum for email and work'],
      ['16 characters', '~105 bits', '~1.3 × 10¹² years', 'Default from a password manager'],
      ['20 characters', '~131 bits', '~8.6 × 10¹⁹ years', 'Master passwords, wallets, admin'],
    ],
    passTitle: 'Passphrase word count vs entropy (EFF large wordlist, 7,776 words)',
    passRows: [
      ['3 words', '~39 bits', 'Weak, avoid'],
      ['4 words', '~52 bits', 'Comparable to an 8-character password'],
      ['5 words', '~65 bits', 'Better than 10 random characters'],
      ['6 words', '~78 bits', 'Comparable to 12 random characters'],
      ['7 words', '~90 bits', 'Suitable for master passwords'],
    ],
    demandTitle: 'What people search for (437 unique queries, 11 languages)',
    demandIntro:
      'We collected Google autocomplete suggestions for generator, strength, manager, length and passphrase seeds in en, uk, ru, pl, de, es, fr, it, pt, ja and zh. Clusters by how many languages show demand:',
    demandRows: [
      ['Generator (password generator, генератор паролів, …)', '11 / 11'],
      ['Strong/safe password guidance', '10 / 11'],
      ['Password managers and platforms', '9 / 11'],
      ['How to create a password', '9 / 11'],
      ['Exact password length (12/16/20 characters)', '5 / 11'],
      ['Passphrase / words / easy to remember', '4 / 11'],
    ],
    methodTitle: 'Method',
    method:
      'Entropy = log2(alphabet size) × length, with a 94-character alphabet (letters, digits, symbols). Passphrase entropy = log2(7776) × words ≈ 12.9 × words. Crack times assume 10¹² guesses per second, i.e. a modern multi-GPU offline attack against a fast hash, while online attacks against a rate-limited login are orders of magnitude slower. All generation on this site uses the Web Crypto API in your browser; nothing is sent to a server.',
    sourcesTitle: 'Sources',
    sources: SOURCES,
    cta: { label: 'Generate a password with these settings', href: '/en' },
  },
  uk: {
    slug: 'password-statistics-2026',
    home: 'Головна',
    title: 'Статистика безпеки паролів 2026: ентропія, час злому та попит',
    description: 'Оригінальні дані 2026: як довжина пароля та кількість слів у фразі впливають на ентропію й час злому, плюс 437 реальних запитів 11 мовами.',
    h1: 'Статистика безпеки паролів 2026',
    intro:
      'Ця сторінка публікує дані, на яких працює наш генератор: як довжина та кількість слів перетворюються на ентропію, скільки насправді триває перебір на сучасному обладнанні і що люди шукають 11 мовами. Усі цифри відтворюються за формулами нижче; дані запитів зібрано з Google autocomplete 31 жовтня 2026 року.',
    lengthTitle: 'Довжина випадкового пароля vs ентропія',
    lengthCols: ['Довжина', 'Ентропія (набір 94 символи)', 'Офлайн-перебір при 10¹²/с', 'Для чого підходить'],
    lengthRows: [
      ['8 символів', '~52 біти', '~1 година', 'Лише маловажливі акаунти'],
      ['12 символів', '~79 бітів', '~19 000 років', 'Мінімум для пошти й роботи'],
      ['16 символів', '~105 бітів', '~1,3 × 10¹² років', 'Стандарт із менеджера паролів'],
      ['20 символів', '~131 біт', '~8,6 × 10¹⁹ років', 'Мастер-паролі, гаманці, адмін-доступ'],
    ],
    passTitle: 'Кількість слів у фразі vs ентропія (EFF large wordlist, 7 776 слів)',
    passRows: [
      ['3 слова', '~39 бітів', 'Слабко, не варто'],
      ['4 слова', '~52 біти', 'Порівнянно з 8-символьним паролем'],
      ['5 слів', '~65 бітів', 'Краще за 10 випадкових символів'],
      ['6 слів', '~78 бітів', 'Порівнянно з 12 випадковими символами'],
      ['7 слів', '~90 бітів', 'Підходить для мастер-пароля'],
    ],
    demandTitle: 'Що шукають люди (437 унікальних запитів, 11 мов)',
    demandIntro:
      'Ми зібрали підказки Google autocomplete для запитів про генератори, надійність, менеджери, довжину та парольні фрази мовами en, uk, ru, pl, de, es, fr, it, pt, ja і zh. Кластери за кількістю мов із попитом:',
    demandRows: [
      ['Генератор (password generator, генератор паролів, …)', '11 / 11'],
      ['Поради про сильний/безпечний пароль', '10 / 11'],
      ['Менеджери паролів і платформи', '9 / 11'],
      ['Як створити пароль', '9 / 11'],
      ['Точна довжина (12/16/20 символів)', '5 / 11'],
      ['Парольна фраза / словами / легко запам’ятати', '4 / 11'],
    ],
    methodTitle: 'Методика',
    method:
      'Ентропія = log2(розмір набору) × довжина, для набору з 94 символів (літери, цифри, символи). Ентропія фрази = log2(7776) × кількість слів ≈ 12,9 × слів. Час злому розраховано для 10¹² спроб за секунду, тобто сучасна офлайн-атака на швидкий хеш, а онлайн-атаки на вхід із обмеженням спроб у рази повільніші. Уся генерація на сайті відбувається через Web Crypto API у вашому браузері; нічого не надсилається на сервер.',
    sourcesTitle: 'Джерела',
    sources: SOURCES,
    cta: { label: 'Згенерувати пароль із цими параметрами', href: '/uk' },
  },
  vi: {
    slug: 'password-statistics-2026',
    home: 'Trang chủ',
    title: 'Thống kê bảo mật mật khẩu 2026: entropy, thời gian bẻ khóa và nhu cầu tìm kiếm',
    description: 'Dữ liệu gốc năm 2026: độ dài mật khẩu và số từ trong cụm mật khẩu quy đổi thành entropy và thời gian bẻ khóa, cùng 437 truy vấn tìm kiếm thật bằng 11 ngôn ngữ.',
    h1: 'Thống kê bảo mật mật khẩu 2026',
    intro:
      'Trang này công bố dữ liệu đứng sau trình tạo mật khẩu của chúng tôi: độ dài và số từ quy đổi thành entropy thế nào, tấn công vét cạn thực tế mất bao lâu trên phần cứng hiện đại, và mọi người tìm kiếm gì bằng 11 ngôn ngữ. Mọi con số đều tái lập được bằng các công thức bên dưới; dữ liệu truy vấn lấy từ Google autocomplete thu thập ngày 31 tháng 10 năm 2026.',
    lengthTitle: 'Độ dài mật khẩu ngẫu nhiên so với entropy',
    lengthCols: ['Độ dài', 'Entropy (nhóm 94 ký tự)', 'Số lần thử ngoại tuyến ở 10¹²/giây', 'Phù hợp cho'],
    lengthRows: [
      ['8 ký tự', '~52 bit', '~1 giờ', 'Chỉ tài khoản ít giá trị'],
      ['12 ký tự', '~79 bit', '~19.000 năm', 'Mức tối thiểu cho email và công việc'],
      ['16 ký tự', '~105 bit', '~1,3 × 10¹² năm', 'Mặc định từ trình quản lý mật khẩu'],
      ['20 ký tự', '~131 bit', '~8,6 × 10¹⁹ năm', 'Mật khẩu chính, ví, quyền quản trị'],
    ],
    passTitle: 'Số từ trong cụm mật khẩu so với entropy (danh sách EFF lớn, 7.776 từ)',
    passRows: [
      ['3 từ', '~39 bit', 'Yếu, nên tránh'],
      ['4 từ', '~52 bit', 'Tương đương mật khẩu 8 ký tự'],
      ['5 từ', '~65 bit', 'Tốt hơn 10 ký tự ngẫu nhiên'],
      ['6 từ', '~78 bit', 'Tương đương 12 ký tự ngẫu nhiên'],
      ['7 từ', '~90 bit', 'Phù hợp cho mật khẩu chính'],
    ],
    demandTitle: 'Mọi người tìm kiếm gì (437 truy vấn riêng biệt, 11 ngôn ngữ)',
    demandIntro:
      'Chúng tôi thu thập gợi ý Google autocomplete cho các từ khóa về trình tạo, độ mạnh, trình quản lý, độ dài và cụm mật khẩu bằng en, uk, ru, pl, de, es, fr, it, pt, ja và zh. Các nhóm theo số ngôn ngữ có nhu cầu:',
    demandRows: [
      ['Trình tạo (password generator, генератор паролів, …)', '11 / 11'],
      ['Hướng dẫn mật khẩu mạnh/an toàn', '10 / 11'],
      ['Trình quản lý mật khẩu và nền tảng', '9 / 11'],
      ['Cách tạo mật khẩu', '9 / 11'],
      ['Độ dài chính xác (12/16/20 ký tự)', '5 / 11'],
      ['Cụm mật khẩu / dùng từ / dễ nhớ', '4 / 11'],
    ],
    methodTitle: 'Phương pháp',
    method:
      'Entropy = log2(kích thước bộ ký tự) × độ dài, với bộ 94 ký tự (chữ cái, chữ số, ký hiệu). Entropy cụm mật khẩu = log2(7776) × số từ ≈ 12,9 × số từ. Thời gian bẻ khóa giả định 10¹² lần thử mỗi giây, tức một cuộc tấn công ngoại tuyến bằng nhiều GPU nhắm vào hàm băm nhanh, còn tấn công trực tuyến vào trang đăng nhập có giới hạn số lần thử chậm hơn nhiều bậc. Mọi thao tác tạo mật khẩu trên trang này dùng Web Crypto API trong trình duyệt của bạn; không có gì được gửi tới máy chủ.',
    sourcesTitle: 'Nguồn tham khảo',
    sources: SOURCES,
    cta: { label: 'Tạo mật khẩu với các thiết lập này', href: '/vi' },
  },
  es: {
    slug: 'password-statistics-2026',
    home: 'Inicio',
    title: 'Estadísticas de seguridad de contraseñas 2026: entropía, tiempo de descifrado y demanda de búsqueda',
    description: 'Datos original 2026: cómo la longitud de la contraseña y la cantidad de palabras en la frase de contraseña se traducen en entropía y tiempo de descifrado, más 437 búsquedas reales en 11 idiomas.',
    h1: 'Estadísticas de seguridad de contraseñas 2026',
    intro: 'Esta página publica los datos detrás de nuestro generador: cómo la longitud y el número de palabras se convierten en entropía, cuánto tarda realmente una búsqueda a ciegas con hardware moderno y qué buscan las personas en 11 idiomas. Todas las cifras son reproducibles con las fórmulas de abajo; los datos de búsqueda provienen de Google autocomplete recopilados el 31 de octubre de 2026.',
    lengthTitle: 'Longitud de la contraseña aleatoria vs entropía',
    lengthCols: ['Longitud', 'Entropía (pool de 94 caracteres)', 'Intentos fuera de línea a 10¹²/s', 'Uso recomendado'],
    lengthRows: [
      ['8 caracteres', '~52 bits', '~1 hora', 'Solo cuentas de bajo valor'],
      ['12 caracteres', '~79 bits', '~19.000 años', 'Mínimo para correo y trabajo'],
      ['16 caracteres', '~105 bits', '~1,3 × 10¹² años', 'Recomendado desde un gestor de contraseñas'],
      ['20 caracteres', '~131 bits', '~8,6 × 10¹⁹ años', 'Contraseñas maestras, wallets, administrador'],
    ],
    passTitle: 'Palabras de frase de contraseña vs entropía (lista grande EFF, 7.776 palabras)',
    passRows: [
      ['3 palabras', '~39 bits', 'Débil, evitar'],
      ['4 palabras', '~52 bits', 'Comparable a una contraseña de 8 caracteres'],
      ['5 palabras', '~65 bits', 'Mejor que 10 caracteres aleatorios'],
      ['6 palabras', '~78 bits', 'Comparable a 12 caracteres aleatorios'],
      ['7 palabras', '~90 bits', 'Apta para contraseñas maestras'],
    ],
    demandTitle: 'Qué buscan las personas (437 consultas únicas, 11 idiomas)',
    demandIntro: 'Recopilamos las sugerencias de Google autocomplete para los seeds de generador, fortaleza, gestor, longitud y frase de contraseña en en, uk, ru, pl, de, es, fr, it, pt, ja y zh. Agrupados por cuántos idiomas muestran demanda:',
    demandRows: [
      ['Generador (password generator, генератор паролів, …)', '11 / 11'],
      ['Guía de contraseña fuerte/segura', '10 / 11'],
      ['Gestores de contraseñas y plataformas', '9 / 11'],
      ['Cómo crear una contraseña', '9 / 11'],
      ['Longitud exacta (12/16/20 caracteres)', '5 / 11'],
      ['Frase de contraseña / palabras / fácil de recordar', '4 / 11'],
    ],
    methodTitle: 'Método',
    method: 'Entropía = log2(tamaño del pool) × longitud, con un pool de 94 caracteres (letras, dígitos, símbolos). Entropía de la frase de contraseña = log2(7776) × palabras ≈ 12,9 × palabras. Los tiempos de descifrado asumen 10¹² intentos por segundo, es decir un ataque offline con GPU moderno contra un hash rápido, mientras que los ataques online contra un login limitado son órdenes de magnitud más lento. Todo el generador en este sitio usa la Web Crypto API en tu navegador; nada se envía a un servidor.',
    sourcesTitle: 'Fuentes',
    sources: SOURCES,
    cta: { label: 'Generar una contraseña con estos ajustes', href: '/es' },
  },
  fr: {
    slug: 'password-statistics-2026',
    home: 'Accueil',
    title: 'Statistiques de sécurité des mots de passe 2026 : entropie, temps de craquage et demande de recherche',
    description: 'Données originaires 2026 : comment la longueur du mot de passe et le nombre de mots du passe-phrase se traduisent en entropie et en temps de craquage, plus 437 recherches réelles dans 11 langues.',
    h1: 'Statistiques de sécurité des mots de passe 2026',
    intro: 'Cette page publie les données derrière notre générateur : comment la longueur et le nombre de mots se convergent en entropie, combien le brute force prend vraiment avec le matériel moderne et ce que les gens cherchent dans 11 langues. Toutes les chiffres sont reproductibles avec les formules ci-dessous ; le données de recherche proviennent d’Autocomplete Google collectées le 31 octobre 2026.',
    lengthTitle: 'Longueur du mot de passe aléatoire vs entropie',
    lengthCols: ['Longueur', 'Entropie (pool 94 caractères)', 'Essais hors ligne à 10¹²/s', 'Usage recommandé'],
    lengthRows: [
      ['8 caractères', '~52 bits', '~1 heure', 'Seuls comptes de faible valeur'],
      ['12 caractères', '~79 bits', '~19.000 ans', 'Minimum pour email et travail'],
      ['16 caractères', '~105 bits', '~1,3 × 10¹² ans', 'De défaut depuis un gestionnaire de mots de passe'],
      ['20 caractères', '~131 bits', '~8,6 × 10¹⁹ ans', 'Mots de passe maîtres, portefeuilles, admin'],
    ],
    passTitle: 'Nombre de mots du passe-phrase vs entropie (liste EFF 7.776 mots)',
    passRows: [
      ['3 mots', '~39 bits', 'Faible, à éviter'],
      ['4 mots', '~52 bits', 'Comparable à un mot de passe 8 caractères'],
      ['5 mots', '~65 bits', 'Meilleur que 10 caractères aléatoires'],
      ['6 mots', '~78 bits', 'Comparable à 12 caractères aléatoires'],
      ['7 mots', '~90 bits', 'Propre aux mots de passe maîtres'],
    ],
    demandTitle: 'Ce que les gens cherchent (437 requêtes uniques, 11 langues)',
    demandIntro: 'Collecte des suggestions Google autocomplete pour les seeds générateur, robustesse, gestionnaire, longueur et passe-phrase dans en, uk, ru, pl, de, es, fr, it, pt, ja et zh. Groupes selon le nombre de langues affichant demande :',
    demandRows: [
      ['Générateur (password generator, генератор паролів, …)', '11 / 11'],
      ['Guide mot de passe fort/sûr', '10 / 11'],
      ['Gestionnaires et plateformes de mots de passe', '9 / 11'],
      ['Comment créer un mot de passe', '9 / 11'],
      ['Longueur exacte (12/16/20 caractères)', '5 / 11'],
      ['Phrase de passe / mots / facile à retenir', '4 / 11'],
    ],
    methodTitle: 'Méthode',
    method: 'Entropie = log2(taille du pool) × longueur, avec un pool de 94 caractères (lettres, chiffres, symboles). Entropie du passe-phrase = log2(7776) × mots ≈ 12,9 × mots. Les temps de craquage assomment 10¹² essais par seconde, c’est-à-dire une attaque offline avec GPU moderne contre un hachage rapide, alors que les attaques en ligne contre une connexion limitée sont des ordres de grandue plus lente. Toute génération sur ce site utilise la Web Crypto API dans votre navigateur ; rien n’est envoyé au serveur.',
    sourcesTitle: 'Sources',
    sources: SOURCES,
    cta: { label: 'Générer un mot de passe avec ces réglages', href: '/fr' },
  },
  de: {
    slug: 'password-statistics-2026',
    home: 'Startseite',
    title: 'Passwort-Sicherheitsstatistik 2026: Entropie, Crack-Zeit und Such-Nachfrage',
    description: 'Originale 2026-Daten: wie Passwortlänge und Passphrase-Wortzahl in Entropie und Crack-Zeit übersetzt werden, plus 437 echte Such-Anfragen in 11 Sprachen.',
    h1: 'Passwort-Sicherheitsstatistik 2026',
    intro: 'Diese Seite veröffentlicht die Daten hinter unserem Generator: wie Länge und Wortzahl in Entropie übersetzt werden, wie lange Brute-Force wirklich gegen moderne Hardware dauert und was Leute in 11 Sprachen suchen. Alle Zahlen sind aus den Formeln unten reproduzierbar; die Suchdaten stammen aus Google-Autocomplete, gesammelt am 31. Oktober 2026.',
    lengthTitle: 'Länge des zufälligen Passworts vs Entropie',
    lengthCols: ['Länge', 'Entropie (94-Zeichen-Pool)', 'Offline-Versuche bei 10¹²/s', 'Empfohlene Verwendung'],
    lengthRows: [
      ['8 Zeichen', '~52 Bit', '~1 Stunde', 'Nur Low-Value-Konten'],
      ['12 Zeichen', '~79 Bit', '~19.000 Jahre', 'Minimum für E-Mail und Arbeit'],
      ['16 Zeichen', '~105 Bit', '~1,3 × 10¹² Jahre', 'Standard aus Passwort-Manager'],
      ['20 Zeichen', '~131 Bit', '~8,6 × 10¹⁹ Jahre', 'Master-Passwörter, Wallets, Admin'],
    ],
    passTitle: 'Passphrase-Wortzahl vs Entropie (EFF-Großwortliste, 7.776 Wörter)',
    passRows: [
      ['3 Wörter', '~39 Bit', 'Schwach, vermeiden'],
      ['4 Wörter', '~52 Bit', 'Vergleichbar mit 8-Zeichen-Passwort'],
      ['5 Wörter', '~65 Bit', 'Besser als 10 zufällige Zeichen'],
      ['6 Wörter', '~78 Bit', 'Vergleichbar mit 12 zufälligen Zeichen'],
      ['7 Wörter', '~90 Bit', 'Geeignet für Master-Passwörter'],
    ],
    demandTitle: 'Was Leute suchen (437 eindeutige Anfragen, 11 Sprachen)',
    demandIntro: 'Wir haben Google-Autocomplete-Vorschläge für Generator, Stärke, Manager, Länge und Passphrase-Seeds in en, uk, ru, pl, de, es, fr, it, pt, ja und zh gesammelt. Gruppiert für die Anzahl der Sprachen mit Nachfrage:',
    demandRows: [
      ['Generator (password generator, генератор паролів, …)', '11 / 11'],
      ['Starkes/sicheres Passwort-Leitfaden', '10 / 11'],
      ['Passwort-Manager und Plattformen', '9 / 11'],
      ['Wie man ein Passwort erstellt', '9 / 11'],
      ['Exakte Länge (12/16/20 Zeichen)', '5 / 11'],
      ['Passphrase / Wörter / leicht zu merken', '4 / 11'],
    ],
    methodTitle: 'Methode',
    method: 'Entropie = log2(Alphabetgröße) × Länge, mit einem 94-Zeichen-Alphabet (Buchstaben, Ziffern, Symbole). Passphrase-Entropie = log2(7776) × Wörter ≈ 12,9 × Wörter. Crack-Zeiten setzen 10¹² Versuche pro Sekunde voraus, also ein modernes Multi-GPU-Offline-Angriff gegen einen schnellen Hash, während Online-Angriff auf eine rate-limitierte Login-Seite viel langsamer sind. Alle Generierung auf dieser Seite nutzt die Web Crypto API in Ihrem Browser; nichts wird an einen Server gesandt.',
    sourcesTitle: 'Quellen',
    sources: SOURCES,
    cta: { label: 'Passwort mit diesen Einstellungen generieren', href: '/de' },
  },
  it: {
    slug: 'password-statistics-2026',
    home: 'Home',
    title: 'Statistiche di sicurezza delle password 2026: entropia, tempo di crack e domanda di ricerca',
    description: 'Dati originali 2026: come la lunghezza della password e il numero di parole della passphrase si traducono in entropia e tempo di crack, più 437 query reali in 11 lingue.',
    h1: 'Statistiche di sicurezza delle password 2026',
    intro: 'Questa pagina pubblica le dati alla base del nostro generatore: come la lunghezza e il numero di parole si convertono in entropia, quanto il brute force impiega realmente su hardware moderno e cosa le persone cercano in 11 lingue. Tutti i numeri sono riproducibili con le formule sotto; i dati di ricerca provengono da Google autocomplete raccolti il 31 ottobre 2026.',
    lengthTitle: 'Lunghezza della password casuale vs entropia',
    lengthCols: ['Lunghezza', 'Entropia (pool 94 caratteri)', 'Tentativi offline a 10¹²/s', 'Uso consigliato'],
    lengthRows: [
      ['8 caratteri', '~52 bit', '~1 ora', 'Solo account di basso valore'],
      ['12 caratteri', '~79 bit', '~19.000 anni', 'Minimo per email e lavoro'],
      ['16 caratteri', '~105 bit', '~1,3 × 10¹² anni', 'Di default da un gestore di password'],
      ['20 caratteri', '~131 bit', '~8,6 × 10¹⁹ anni', 'Password master, portafogli, amministratore'],
    ],
    passTitle: 'Numero di parole della passphrase vs entropia (lista EFF grande 7.776 parole)',
    passRows: [
      ['3 parole', '~39 bit', 'Debole, evitare'],
      ['4 parole', '~52 bit', 'Comparabile a una password di 8 caratteri'],
      ['5 parole', '~65 bit', 'Meglio di 10 caratteri casuali'],
      ['6 parole', '~78 bit', 'Comparabile a 12 caratteri casuali'],
      ['7 parole', '~90 bit', 'Adatto a password master'],
    ],
    demandTitle: 'Cosa le persone cercano (437 query uniche, 11 lingue)',
    demandIntro: 'Abbiamo raccolto i suggerimenti Google autocomplete per i seed generatore, robustezza, gestore, lunghezza e passphrase in en, uk, ru, pl, de, es, fr, it, pt, ja e zh. Raggruppati per il numero di lingue con domanda:',
    demandRows: [
      ['Generatore (password generator, генератор паролів, …)', '11 / 11'],
      ['Guida password forte/sicura', '10 / 11'],
      ['Gestori di password e piattaforme', '9 / 11'],
      ['Come creare una password', '9 / 11'],
      ['Lunghezza esatta (12/16/20 caratteri)', '5 / 11'],
      ['Passphrase / parole / facile da ricordare', '4 / 11'],
    ],
    methodTitle: 'Metodo',
    method: 'Entropia = log2(dimensione pool) × lunghezza, con un pool di 94 caratteri (lettere, cifre, simboli). Entropia della passphrase = log2(7776) × parole ≈ 12,9 × parole. I tempi di crack assumono 10¹² tentativi al secondo, cioè un attacco offline multi-GPU moderno contro un hash rapido, mentre gli attacchi online contro un login limitato sono ordini di grandezza più lenti. Tutta la generazione in questo sito usa la Web Crypto API nel tuo browser; nessun dato viene inviato a un server.',
    sourcesTitle: 'Fonti',
    sources: SOURCES,
    cta: { label: 'Generare una password con queste impostazioni', href: '/it' },
  },
  pt: {
    slug: 'password-statistics-2026',
    home: 'Início',
    title: 'Estatísticas de segurança de senhas 2026: entropia, tempo de quebra e demanda de busca',
    description: 'Dados originais 2026: como a comprimento da senha e a número de palavras na frase passfrase se traduzem em entropia e tempo de quebra, mais 437 queries reais em 11 idiomas.',
    h1: 'Estatísticas de segurança de senhas 2026',
    intro: 'Esta página publica os dados por trás do nosso gerador: como a comprimento e a número de palavras se convertem em entropia, quanto leva realmente força-bruta com hardware moderno e o que as pessoas buscam em 11 idiomas. Todos os números são reproduzíveis com as fórmulas abaixo; os dados de busca vêm de Google autocomplete coletado em 31 de outubro de 2026.',
    lengthTitle: 'Comprimento da senha aleatória vs entropia',
    lengthCols: ['Comprimento', 'Entropia (pool de 94 caracteres)', 'Tentativas offline a 10¹²/s', 'Uso recomendado'],
    lengthRows: [
      ['8 caracteres', '~52 bits', '~1 hora', 'Somente contas de baixo valor'],
      ['12 caracteres', '~79 bits', '~19.000 anos', 'Mínimo para e-mail e trabalho'],
      ['16 caracteres', '~105 bits', '~1,3 × 10¹² anos', 'Padrão do gerenciador de senhas'],
      ['20 caracteres', '~131 bits', '~8,6 × 10¹⁹ anos', 'Senhas mestre, carteiras, admin'],
    ],
    passTitle: 'Número de palavras da frase passfrase vs entropia (lista grande EFF, 7.776 palavras)',
    passRows: [
      ['3 palavras', '~39 bits', 'Fraco, evitar'],
      ['4 palavras', '~52 bits', 'Comparável a senha de 8 caracteres'],
      ['5 palavras', '~65 bits', 'Melhor que 10 caracteres aleatórios'],
      ['6 palavras', '~78 bits', 'Comparável a 12 caracteres aleatórios'],
      ['7 palavras', '~90 bits', 'Adequado para senhas mestre'],
    ],
    demandTitle: 'O que as pessoas buscam (437 consultas únicas, 11 idiomas)',
    demandIntro: 'Coletamos as sugestões Google autocomplete para seeds gerador, força, gerenciador, comprimento e frase passfrase em en, uk, ru, pl, de, es, fr, it, pt, ja e zh. Agrupados pelo número de idiomas com demanda:',
    demandRows: [
      ['Gerador (password generator, генератор паролів, …)', '11 / 11'],
      ['Guia de senha forte/segura', '10 / 11'],
      ['Gerenciadores de senhas e plataformas', '9 / 11'],
      ['Como criar uma senha', '9 / 11'],
      ['Comprimento exato (12/16/20 caracteres)', '5 / 11'],
      ['Frase passfrase / palavras / fácil de lembrar', '4 / 11'],
    ],
    methodTitle: 'Método',
    method: 'Entropia = log2(tamanho do pool) × comprimento, com pool de 94 caracteres (letras, dígitos, símbolos). Entropia da frase passfrase = log2(7776) × palavras ≈ 12,9 × palavras. Os tempos de quebra assumem 10¹² tentativas por segundo, ou seja um ataque offline multi-GPU moderno contra um hash rápido, enquanto os ataques online contra um login limitado são ordens de grandeza mais lento. Todo gerador neste site usa a Web Crypto API no seu navegador; nada é enviado a um servidor.',
    sourcesTitle: 'Fontes',
    sources: SOURCES,
    cta: { label: 'Gerar senha com estas configurações', href: '/pt' },
  },
  ru: {
    slug: 'password-statistics-2026',
    home: 'Главная',
    title: 'Статистика безопасности паролей 2026: энтропия, время взлома и спрос',
    description: 'Оригинальные данные 2026: как длина пароля и число слов в фразе преобразуются в энтропию и время взлома, а также 437 реальных запросов на 11 языках.',
    h1: 'Статистика безопасности паролей 2026',
    intro: 'Эта страница публикует данные, на которых работает наш генератор: как длина и число слов преобразуются в энтропию, сколько на самом деле занимает перебор на современном оборудовании и что люди ищут на 11 языках. Все цифры воспроизводятся по формулам ниже; данные запросов собраны из Google autocomplete 31 октября 2026 года.',
    lengthTitle: 'Длина случайного пароля против энтропии',
    lengthCols: ['Длина', 'Энтропия (пул 94 символов)', 'Офлайн-перебор при 10¹²/с', 'Рекомендуемое использование'],
    lengthRows: [
      ['8 символов', '~52 бита', '~1 час', 'Только низкоценные аккаунты'],
      ['12 символов', '~79 бит', '~19 000 лет', 'Минимум для почты и работы'],
      ['16 символов', '~105 бит', '~1,3 × 10¹² лет', 'Стандарт из менеджера паролей'],
      ['20 символов', '~131 бит', '~8,6 × 10¹⁹ лет', 'Мастер-пароли, кошельки, админ'],
    ],
    passTitle: 'Число слов в фразе против энтропии (EFF large wordlist, 7 776 слов)',
    passRows: [
      ['3 слова', '~39 бит', 'Слабо, не стоит'],
      ['4 слова', '~52 бита', 'Сравнимо с 8-символьным паролем'],
      ['5 слов', '~65 бит', 'Лучше 10 случайных символов'],
      ['6 слов', '~78 бит', 'Сравнимо с 12 случайными символами'],
      ['7 слов', '~90 бит', 'Подходит для мастер-пароля'],
    ],
    demandTitle: 'Что ищут люди (437 уникальных запросов, 11 языков)',
    demandIntro: 'Собрали подсказки Google autocomplete для запросов про генераторы, прочность, менеджеры, длину и парольные фразы на en, uk, ru, pl, de, es, fr, it, pt, ja и zh. Кластеры по числу языков с спросом:',
    demandRows: [
      ['Генератор (password generator, генератор паролів, …)', '11 / 11'],
      ['Советы про сильный/безопасный пароль', '10 / 11'],
      ['Менеджеры паролей и платформы', '9 / 11'],
      ['Как создать пароль', '9 / 11'],
      ['Точная длина (12/16/20 символов)', '5 / 11'],
      ['Парольная фраза / словами / легко запомнить', '4 / 11'],
    ],
    methodTitle: 'Методика',
    method: 'Энтропия = log2(размер пула) × длина, с пулом из 94 символов (буквы, цифры, символы). Энтропия фразы = log2(7776) × число слов ≈ 12,9 × слов. Время взлома рассчитывается для 10¹² попыток в секунду, то есть современный офлайн-атаку на быстрый хеш, а онлайн-атаки на ввод отличительным ограничением попыток разы медленнее. Вся генерация на этом сайте отсылается через Web Crypto API в вашем браузере; ничего не отправляется на сервер.',
    sourcesTitle: 'Источники',
    sources: SOURCES,
    cta: { label: 'Сгенерировать пароль с этими параметрами', href: '/ru' },
  },
  zh: {
    slug: 'password-statistics-2026',
    home: '首页',
    title: '2026 密码安全统计：熵、破解时间与搜索需求',
    description: '2026 原始数据：密码长度和密码短语词数如何转化为熵与破解时间，以及 11 种语言中的 437 个真实搜索查询。',
    h1: '2026 密码安全统计',
    intro: '本页发布我们生成器背后的数据：长度和单词数如何转化为熵，现代硬件上暴力破解实际需要多长时间，以及人们在 11 种语言中搜索什么。所有数字可由以下公式复现；查询数据来自 2026 年 10 月 31 日的 Google 自动完成收集。',
    lengthTitle: '随机密码长度 vs 熵',
    lengthCols: ['长度', '熵（94 字符池）', '10¹²/秒离线尝试', '推荐用途'],
    lengthRows: [
      ['8 字符', '~52 位', '~1 小时', '仅用于低价值账户'],
      ['12 字符', '~79 位', '~19,000 年', '邮箱和工作的最小值'],
      ['16 字符', '~105 位', '~1.3 × 10¹² 年', '密码管理器的默认值'],
      ['20 字符', '~131 位', '~8.6 × 10¹⁹ 年', '主密码、钱包、管理员'],
    ],
    passTitle: '密码短语词数 vs 熵（EFF 大词库，7,776 词）',
    passRows: [
      ['3 词', '~39 位', '弱，避免'],
      ['4 词', '~52 位', '相当于 8 字符密码'],
      ['5 词', '~65 位', '优于 10 随机字符'],
      ['6 词', '~78 位', '相当于 12 随机字符'],
      ['7 词', '~90 位', '适用于主密码'],
    ],
    demandTitle: '人们搜索什么（437 个唯一查询，11 种语言）',
    demandIntro: '我们收集了 generator, strength, manager, length 和 passphrase seed 的 Google 自动完成建议，语言为 en, uk, ru, pl, de, es, fr, it, pt, ja 和 zh。按语言需求数分组：',
    demandRows: [
      ['生成器（password generator, генератор паролів, …）', '11 / 11'],
      ['强/安全密码指南', '10 / 11'],
      ['密码管理器和平台', '9 / 11'],
      ['如何创建密码', '9 / 11'],
      ['精确长度（12/16/20 字符）', '5 / 11'],
      ['密码短语 / 词 / 易记', '4 / 11'],
    ],
    methodTitle: '方法',
    method: '熵 = log2(字符池大小) × 长度，94 字符池（字母、数字、符号）。密码短语熵 = log2(7776) × 词数 ≈ 12.9 × 词数。破解时间假设每秒 10¹² 次尝试，即一次现代多 GPU 离线攻击快速哈希，而针对限速登录的在线攻击更慢许多级。本站的所有生成使用浏览器中的 Web Crypto API；没有任何数据发送到服务器。',
    sourcesTitle: '来源',
    sources: SOURCES,
    cta: { label: '用这些设置生成密码', href: '/zh' },
  },
  ja: {
    slug: 'password-statistics-2026',
    home: 'ホーム',
    title: '2026 パスワードセキュリティ統計: エントロピー、クラック時間と検索需要',
    description: '2026 の元データ: パスワード長とパスフレーズ単数がエントロピーとクラック時間にどう変換されるか、そして 11 言語で 437 個の実検索クエリ。',
    h1: '2026 パスワードセキュリティ統計',
    intro: 'このページは当サイトの生成器についてのデータを公開します: 長さと単数がエントロピーに変換される仕組み、現代的なハードウェアでのブルートフォースが実際にどれくらいかかるか、そして11言語で人が検索する内容。すべての数字は下記の公式から再現可能です; クエリデータは 2026 年 10 月 31 日に収集された Google オートコンプリートから。',
    lengthTitle: 'ランダムパスワード長 vs エントロピー',
    lengthCols: ['長さ', 'エントロピー（94 文字プール）', 'オフライン試行 10¹²/秒', '推奨用途'],
    lengthRows: [
      ['8 文字', '~52 ビット', '~1 時間', '低価値アカウントのみ'],
      ['12 文字', '~79 ビット', '~19,000 年', 'メールと労働の最小'],
      ['16 文字', '~105 ビット', '~1.3 × 10¹² 年', 'パスワードマネージャのデフォルト'],
      ['20 文字', '~131 ビット', '~8.6 × 10¹⁹ 年', 'マスターパスワード、ウォレット、管理'],
    ],
    passTitle: 'パスフレーズ単数 vs エントロピー (EFF 大ワードリスト 7,776 語)',
    passRows: [
      ['3 語', '~39 ビット', '弱、避ける'],
      ['4 語', '~52 ビット', '8 文字パスワード並'],
      ['5 語', '~65 ビット', '10 ランダム文字より良い'],
      ['6 語', '~78 ビット', '12 ランダム文字並'],
      ['7 語', '~90 ビット', 'マスターパスワードに適切'],
    ],
    demandTitle: '人が検索する内容（437 ユニーククエリ、11 言語）',
    demandIntro: '生成器、強さ、マネージャ、長さ、パスフレーズの Google オートコンプリート候補を en, uk, ru, pl, de, es, fr, it, pt, ja と zh で収集しました。需要の言語数でクラスタ化:',
    demandRows: [
      ['生成器（password generator, генератор паролів, …）', '11 / 11'],
      ['強/安全パスワードガイド', '10 / 11'],
      ['パスワードマネージャとプラットフォーム', '9 / 11'],
      ['パスワードを作る方法', '9 / 11'],
      ['正確な長さ（12/16/20 文字）', '5 / 11'],
      ['パスフレーズ / 単数 / 覚えやすい', '4 / 11'],
    ],
    methodTitle: '方法',
    method: 'エントロピー = log2(文字プールサイズ) × 長さ、94 文字プール（文字、数字、シンボル）。パスフレーズエントロピー = log2(7776) × 単数 ≈ 12.9 × 単数。クラック時間は 10¹² 試行毎秒、つまりモダンなマルチ GPU オフライン攻撃が速いハッシュに対して、またオンライン攻撃は限定ログインに対しては順にも遅く。このサイトのすべての生成器はブラウザの Web Crypto API で行われ、サーバーへは何も送られない。',
    sourcesTitle: 'ソース',
    sources: SOURCES,
    cta: { label: 'これらの設定でパスワードを生成する', href: '/ja' },
  },
  pl: {
    slug: 'password-statistics-2026',
    home: 'Strona główna',
    title: 'Statystyki bezpieczeństwa haseł 2026: entropia, czas wyłamania i popyt',
    description: 'Programy 2026: jak długość hasła i liczba słów w frazie przełomowie entropia i czas wyłamania, plus 437 realnych zapytań w 11 językach.',
    h1: 'Statystyki bezpieczeństwa haseł 2026',
    intro: 'Ta strona publikuje dane stojące za naszym generatorem: jak długość i liczba słów zamieniają entropia, ile realne brute-force zużywa na nowoczesnym sprzęcie i co ludzie szukają w 11 językach. Wszystkie liczby są reprodukowalne z wzorów poniżej; dane zapytań pochodzą z Google autocomplete 31 października 2026.',
    lengthTitle: 'Długość hasła losowego vs entropia',
    lengthCols: ['Długość', 'Entropia (pul 94 znaków)', 'Offline-przemysł przy 10¹²/s', 'Zalecane zastosowanie'],
    lengthRows: [
      ['8 znaków', '~52 bitów', '~1 godzina', 'Tylko niskowartościowe konta'],
      ['12 znaków', '~79 bitów', '~19 000 lat', 'Minimum dla e-maila i pracy'],
      ['16 znaków', '~105 bitów', '~1,3 × 10¹² lat', 'Domyślny z menedżera haseł'],
      ['20 znaków', '~131 bitów', '~8,6 × 10¹⁹ lat', 'Hasła mistrzowskie, portfele, admin'],
    ],
    passTitle: 'Liczba słów w frazie vs entropia (EFF large wordlist, 7 776 słów)',
    passRows: [
      ['3 słowa', '~39 bitów', 'Słaba, nie warto'],
      ['4 słowa', '~52 bitów', 'Porównywalne z hasłem 8-znakowym'],
      ['5 słów', '~65 bitów', 'Lepiej niż 10 losowych znaków'],
      ['6 słów', '~78 bitów', 'Porównywalne z 12 losowymi znakami'],
      ['7 słów', '~90 bitów', 'Nadaje do haseł mistrzowskich'],
    ],
    demandTitle: 'Co szukają ludzie (437 unikalnych zapytań, 11 języków)',
    demandIntro: 'Zbieraliśmy podpowiedzi Google autocomplete dla seeds generatora, siły, menedżera, długości i fraz haseł w en, uk, ru, pl, de, es, fr, it, pt, ja i zh. Grupy dla liczny języków z popytem:',
    demandRows: [
      ['Generatora (password generator, генератор паролів, …)', '11 / 11'],
      ['Porady o mocnym/bezpiecznym haśle', '10 / 11'],
      ['Menedżery haseł i platformy', '9 / 11'],
      ['Jak utworzyć hasło', '9 / 11'],
      ['Dokładna długość (12/16/20 znaków)', '5 / 11'],
      ['Fraza hasła / słowami / łatwo zapamiętać', '4 / 11'],
    ],
    methodTitle: 'Metoda',
    method: 'Entropia = log2(wielkość pulu) × długość, z puli 94 znaków (litery, cyfry, symbole). Entropia frazy = log2(7776) × liczby słów ≈ 12,9 × słów. Czas wyłamania liczony dla 10¹² prób na sekunda, czyli współczesna offline-atak na szybki hash, podczas gdy online-atak na limit login jest rzed razy wolniejszy. Wszystkie generacje na tej stronie są via przeglądarkę Web Crypto API; nic nie wysyłane do serwer.',
    sourcesTitle: 'Źródła',
    sources: SOURCES,
    cta: { label: 'Wygenerować hasło z tymi parametrami', href: '/pl' },
  },
};

export const runtime = 'nodejs';
export const revalidate = 86400;
export const dynamicParams = false;

// 12 locales: returned as is for the parent locale; zh and ja re-export under the CJK tree.
export function generateStaticParams({ params }: { params?: { locale: string } } = {}) {
  if (params?.locale && (LOCALES as readonly string[]).includes(params.locale))
    return [{ locale: params.locale }];
  return LOCALES.filter((locale) => !CJK_LOCALES.includes(locale)).map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const copy = COPY[(locale as Locale) in COPY ? (locale as Locale) : 'en'];
  const canonical = `${baseUrl}/${locale}/${copy.slug}`;
  return {
    title: copy.title,
    description: copy.description,
    alternates: {
      canonical,
      languages: Object.fromEntries([
        ...LOCALES.map((locale) => [locale, `${baseUrl}/${locale}/${COPY[locale].slug}`] as const),
        ['x-default', `${baseUrl}/en/${COPY.en.slug}`],
      ]),
    },
    openGraph: {
      title: copy.title,
      description: copy.description,
      url: canonical,
      siteName: 'generatepasswordto.me',
      type: 'article',
    },
    robots: { index: true, follow: true },
  };
}

export default async function PasswordStatisticsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const copy = COPY[(locale as Locale) in COPY ? (locale as Locale) : 'en'];

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: copy.h1,
    description: copy.description,
    datePublished: '2026-11-02',
    dateModified: '2026-11-02',
    inLanguage: locale,
    author: { '@type': 'Organization', name: 'GeneratePasswordTo Editorial Team' },
    publisher: { '@type': 'Organization', name: 'generatepasswordto.me', url: baseUrl },
    citation: copy.sources.map((s) => s.href),
    mainEntityOfPage: `${baseUrl}/${locale}/${copy.slug}`,
  };

  return (
    <LocalizedPageShell locale={locale}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <section className="max-w-4xl mx-auto px-4 pt-10 pb-16">
        <Breadcrumbs
          language={locale}
          items={[
            { label: copy.home, href: homeHref(locale) },
            { label: copy.h1 },
          ]}
        />
        <article className="mt-4 rounded-24 border border-[#E5F6FF] dark:border-[#374151] bg-white dark:bg-[#171717] p-6 md:p-8">
          <h1 className="text-3xl md:text-4xl font-bold text-[#071016] dark:text-[#e0e0e0]">{copy.h1}</h1>
          <p className="mt-4 text-[#374151] dark:text-[#c7c7c7] leading-7">{copy.intro}</p>

          <h2 className="mt-8 text-2xl font-semibold text-[#071016] dark:text-[#e0e0e0]">{copy.lengthTitle}</h2>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr>
                  {copy.lengthCols.map((c) => (
                    <th key={c} className="border-b border-[#E5F6FF] dark:border-[#374151] px-2 py-2 text-left font-semibold text-[#071016] dark:text-[#e0e0e0]">{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {copy.lengthRows.map((row) => (
                  <tr key={row[0]}>
                    {row.map((cell) => (
                      <td key={cell} className="border-b border-[#E5F6FF] dark:border-[#374151] px-2 py-2 text-[#374151] dark:text-[#c7c7c7]">{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 className="mt-8 text-2xl font-semibold text-[#071016] dark:text-[#e0e0e0]">{copy.passTitle}</h2>
          <ul className="mt-3 list-disc pl-5 space-y-1 text-[#374151] dark:text-[#c7c7c7]">
            {copy.passRows.map((r) => (
              <li key={r[0]}><strong>{r[0]}</strong>: {r[1]}. {r[2]}</li>
            ))}
          </ul>

          <h2 className="mt-8 text-2xl font-semibold text-[#071016] dark:text-[#e0e0e0]">{copy.demandTitle}</h2>
          <p className="mt-2 text-[#374151] dark:text-[#c7c7c7] leading-7">{copy.demandIntro}</p>
          <ul className="mt-3 list-disc pl-5 space-y-1 text-[#374151] dark:text-[#c7c7c7]">
            {copy.demandRows.map((r) => (
              <li key={r[0]}>{r[0]}: <strong>{r[1]}</strong></li>
            ))}
          </ul>

          <h2 className="mt-8 text-2xl font-semibold text-[#071016] dark:text-[#e0e0e0]">{copy.methodTitle}</h2>
          <p className="mt-2 text-[#374151] dark:text-[#c7c7c7] leading-7">{copy.method}</p>

          <h2 className="mt-8 text-2xl font-semibold text-[#071016] dark:text-[#e0e0e0]">{copy.sourcesTitle}</h2>
          <ul className="mt-2 list-disc pl-5 space-y-1">
            {copy.sources.map((s) => (
              <li key={s.href}>
                <a className="text-[#2A4E63] dark:text-[#38beff] underline underline-offset-4 hover:text-[#1f3b4c] dark:hover:text-[#d7f2ff]" href={s.href} target="_blank" rel="noopener noreferrer">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>

          <p className="mt-8">
            <a className="inline-flex items-center rounded-full bg-[#05a9ff] px-5 py-2.5 text-[15px] font-semibold !text-[#0a1e2a] hover:bg-[#38beff]" href={copy.cta.href}>
              {copy.cta.label}
            </a>
          </p>
        </article>
      </section>
    </LocalizedPageShell>
  );
}
