import { ADD_BOOKING, REMOVE_BOOKING } from "./actionTypes";
import initialState from "./initialState";

// Next ID generate function
const nextBooking = (bookings) => {
  const maxId = bookings.reduce(
    (maxId, currentBookingInfo) => Math.max(maxId, parseInt(currentBookingInfo.id)),
    0
  );
  return (maxId + 1).toString(); 
};
// from, to, date, guests, travelClass
const reducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_BOOKING:
      if (state.length >= 3) return state; 
      return [
        ...state,
        {
          id: nextBooking(state),
          destinationFrom: action.payload.from,
          destinationTo: action.payload.to,
          date: action.payload.date,
          guest: action.payload.guests,
          travelClass: action.payload.travelClass,
        },
      ];

    case REMOVE_BOOKING:
      return state.filter((booking) => booking.id !== action.payload);

    default:
      return state;
  }
};

export default reducer;
