/**
 * The 2026 password statistics page is published in every supported locale.
 * Pages that link to it must check `hasStatisticsPage` first, otherwise the other
 * locales would render links to a 404, and those links are how Google discovers
 * the page, so a broken one is worse than no link at all.
 */

export const STATISTICS_PAGE_LOCALES = ['en', 'uk', 'es', 'fr', 'de', 'it', 'pt', 'ru', 'zh', 'ja', 'pl', 'vi'] as const;

export type StatisticsPageLocale = (typeof STATISTICS_PAGE_LOCALES)[number];

type StatisticsLinkCopy = {
  heading: string;
  description: string;
  label: string;
};

const STATISTICS_LINK_COPY: Record<StatisticsPageLocale, StatisticsLinkCopy> = {
  en: {
    heading: 'Password statistics 2026',
    description:
      'Breach volumes, password length and reuse data compiled from public security reports: the context behind every guide on this page.',
    label: 'Read the 2026 password statistics',
  },
  uk: {
    heading: 'Статистика паролів 2026',
    description:
      'Дані про обсяг витоків, довжину паролів і повторне використання з публічних звітів: контекст для кожного гайда на цій сторінці.',
    label: 'Статистика паролів 2026',
  },
  es: {
    heading: 'Estadísticas de contraseñas 2026',
    description:
      'Volumen de brechas, longitud de contraseñas y reutilización compiladas desde informes de seguridad públicos: el contexto detrás de cada guía de esta página.',
    label: 'Leer las estadísticas de contraseñas 2026',
  },
  fr: {
    heading: 'Statistiques des mots de passe 2026',
    description:
      'Volumes de fuites, longueur des mots de passe et réutilisation compilés depuis rapports de sécurité publics : le contexte derrière chaque guide de cette page.',
    label: 'Lire les statistiques des mots de passe 2026',
  },
  de: {
    heading: 'Passwort-Statistiken 2026',
    description:
      'Volumen und Länge von Passwörtern sowie Wiederverwendung aus öffentlichen Sicherheitssicherungen: der Kontext hinter jedem Leitfaden auf dieser Seite.',
    label: '2026 Passwort-Statistiken lesen',
  },
  it: {
    heading: 'Statistiche delle password 2026',
    description:
      'Volumi di breach, lunghezza delle password e riutilizzo compilati da report di sicurezza pubblici: il contesto dietro ogni guida di questa pagina.',
    label: 'Leggi le statistiche delle password 2026',
  },
  pt: {
    heading: 'Estatísticas de senhas 2026',
    description:
      'Volumes de brechas, comprimento e reutilização de senhas compilados de relatórios de segurança públicos: o contexto atrás de cada guia desta página.',
    label: 'Leia as estatísticas de senhas 2026',
  },
  ru: {
    heading: 'Статистика паролей 2026',
    description:
      'Объемы угроз, длина паролей и повторное использование из публичных докладов безопасности: контекст для каждого гайда на этой странице.',
    label: 'Статистика паролей 2026',
  },
  zh: {
    heading: '2026 密码统计',
    description:
      '基于公开安全报告的泄露量、密码长度和重用数据：本页指南的完整背景。',
    label: '阅读 2026 密码统计',
  },
  ja: {
    heading: '2026 パスワード統計',
    description:
      '公開セキュリティ報告に基づく漏洩量、パスワード長、再利用データ: このページの各ガイドの背景。',
    label: '2026 パスワード統計を読む',
  },
  pl: {
    heading: 'Statystyki haseł 2026',
    description:
      'Volumeny ujawnień, długość haseł i ponowne wykorzystanie ze publicznych raportów bezpieczeństwa: kontekst wszystkich poradników na tej stronie.',
    label: 'Przeczytaj statystyki haseł 2026',
  },
  vi: {
    heading: 'Thống kê mật khẩu 2026',
    description:
      'Số liệu về rò rỉ dữ liệu, độ dài và việc dùng lại mật khẩu từ các báo cáo công khai: bối cảnh cho mọi hướng dẫn trên trang này.',
    label: 'Đọc thống kê mật khẩu 2026',
  },
};

function normalizeLocale(locale: string): StatisticsPageLocale {
  const key = (locale || 'en').trim().toLowerCase().split(/[-_]/)[0];
  return (STATISTICS_PAGE_LOCALES as readonly string[]).includes(key)
    ? (key as StatisticsPageLocale)
    : 'en';
}

export function hasStatisticsPage(locale: string): boolean {
  const key = (locale || 'en').trim().toLowerCase().split(/[-_]/)[0];
  return (STATISTICS_PAGE_LOCALES as readonly string[]).includes(key);
}

export function getStatisticsLinkCopy(locale: string): StatisticsLinkCopy {
  return STATISTICS_LINK_COPY[normalizeLocale(locale)];
}
