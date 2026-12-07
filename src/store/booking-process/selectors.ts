import { State } from '../../types/state';

export const getBookingPlaces = (state: State) =>
  state.booking.places;

export const getBookingPlacesStatus = (state: State) =>
  state.booking.placesStatus;

export const getBookingQuestId = (state: State) =>
  state.booking.questId;

export const getReservations = (state: State) =>
  state.booking.reservations;

export const getReservationsStatus = (state: State) =>
  state.booking.reservationsStatus;
