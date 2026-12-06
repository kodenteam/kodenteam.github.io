const telegramUsername = 'lomrk';

// photo: необязательное поле, например 'alexander.webp' из public/images/team/.
// Пока фото нет, строка показывается без него, без заглушек.
export const team = [
  { name: 'Александр Конопелько', role: 'Разработчик', telegram: telegramUsername },
  { name: 'Григорий Костенко', role: 'Разработчик' },
  { name: 'Михаил Выртосу', role: 'Дизайнер' },
];

export const telegram = `https://t.me/${telegramUsername}`;
export const telegramHandle = `@${telegramUsername}`;
