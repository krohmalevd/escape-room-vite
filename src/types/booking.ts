import { BookingDate } from '../const';
import { Quest } from './quest';

export type BookingLocation = {
  address: string;
  coords: [number, number];
};

export type TimeSlot = {
  time: string;
  isAvailable: boolean;
};

export type BookingSlots = {
  today: TimeSlot[];
  tomorrow: TimeSlot[];
};

export type BookingPlace = {
  id: string;
  location: BookingLocation;
  slots: BookingSlots;
};

export type BookingData = {
  placeId: string;
  date: BookingDate;
  time: string;
  contactPerson: string;
  phone: string;
  withChildren: boolean;
  peopleCount: number;
};

export type BookingRequest = {
  questId: string;
  data: BookingData;
};

export type Reservation = Omit<BookingData, 'placeId'> & {
  id: string;
  location: BookingLocation;
  quest: Quest;
};

export type BookingFormData = {
  slot: string;
  contactPerson: string;
  phone: string;
  peopleCount: number;
  withChildren: boolean;
  agreement: boolean;
};
