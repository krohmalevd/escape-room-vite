export enum AppRoute {
  Root = '/',
  Quest = '/quest/:id',
  Contacts = '/contacts',
  Login = '/login',
  Booking = '/quest/:id/booking',
  MyQuests = '/my-quests',
  NotFound = '*',
}

export enum APIRoute {
  Quest = '/quest',
  QuestDetails = '/quest/:id',
  Login = '/login',
  Logout = '/logout',
  Booking = '/quest/:id/booking',
  Reservation = '/reservation',
  ReservationDetails = '/reservation/:id',
}

export enum AuthorizationStatus {
  Auth = 'AUTH',
  NoAuth = 'NO_AUTH',
  Unknown = 'UNKNOWN',
}

export enum RequestStatus {
  Idle = 'idle',
  Loading = 'loading',
  Success = 'success',
  Error = 'error',
  NotFound = 'not-found',
}

export enum QuestType {
  Adventures = 'adventures',
  Horror = 'horror',
  Mystic = 'mystic',
  Detective = 'detective',
  SciFi = 'sci-fi',
}

export enum QuestLevel {
  Easy = 'easy',
  Medium = 'medium',
  Hard = 'hard',
}

export enum BookingDate {
  Today = 'today',
  Tomorrow = 'tomorrow',
}

export const BOOKING_DATE_LABELS = {
  [BookingDate.Today]: 'Сегодня',
  [BookingDate.Tomorrow]: 'Завтра',
} as const;

export const QUEST_LEVEL_LABELS = {
  [QuestLevel.Easy]: 'Лёгкий',
  [QuestLevel.Medium]: 'Средний',
  [QuestLevel.Hard]: 'Сложный',
} as const;

export const QUEST_TYPE_LABELS = {
  [QuestType.Adventures]: 'Приключения',
  [QuestType.Horror]: 'Ужасы',
  [QuestType.Mystic]: 'Мистика',
  [QuestType.Detective]: 'Детектив',
  [QuestType.SciFi]: 'Sci-fi',
} as const;

export const ALL_QUEST_TYPES = 'all';
export const ANY_QUEST_LEVEL = 'any';

export const PhoneLength = {
  OperatorCode: 3,
  FirstGroup: 6,
  SecondGroup: 8,
  FullNumber: 10,
} as const;
