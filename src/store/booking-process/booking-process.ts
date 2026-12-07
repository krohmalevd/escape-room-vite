import { createSlice } from '@reduxjs/toolkit';
import { RequestStatus } from '../../const';
import {
  BookingPlace,
  Reservation,
} from '../../types/booking';
import {
  fetchBookingPlacesAction,
  fetchReservationsAction,
  deleteReservationAction,
  logoutAction,
} from '../api-actions';

type BookingProcess = {
  places: BookingPlace[];
  placesStatus: RequestStatus;
  questId: string | null;
  reservations: Reservation[];
  reservationsStatus: RequestStatus;
};

const initialState: BookingProcess = {
  places: [],
  placesStatus: RequestStatus.Idle,
  questId: null,
  reservations: [],
  reservationsStatus: RequestStatus.Idle,
};

export const bookingProcess = createSlice({
  name: 'booking',
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(fetchBookingPlacesAction.pending, (state, action) => {
        state.places = [];
        state.placesStatus = RequestStatus.Loading;
        state.questId = action.meta.arg;
      })
      .addCase(fetchBookingPlacesAction.fulfilled, (state, action) => {
        if (state.questId === action.meta.arg) {
          state.places = action.payload;
          state.placesStatus = RequestStatus.Success;
        }
      })
      .addCase(fetchBookingPlacesAction.rejected, (state, action) => {
        if (!action.meta.aborted && state.questId === action.meta.arg) {
          state.placesStatus = RequestStatus.Error;
        }
      })
      .addCase(fetchReservationsAction.pending, (state) => {
        state.reservations = [];
        state.reservationsStatus = RequestStatus.Loading;
      })
      .addCase(fetchReservationsAction.fulfilled, (state, action) => {
        state.reservations = action.payload;
        state.reservationsStatus = RequestStatus.Success;
      })
      .addCase(fetchReservationsAction.rejected, (state, action) => {
        if (!action.meta.aborted) {
          state.reservationsStatus = RequestStatus.Error;
        }
      })
      .addCase(deleteReservationAction.fulfilled, (state, action) => {
        state.reservations = state.reservations.filter(
          (reservation) => reservation.id !== action.payload,
        );
      })
      .addCase(logoutAction.fulfilled, () => initialState);
  },
});
