import { ADD_BOOKING, REMOVE_BOOKING } from "./actionTypes"

export const addBooking = (bookinInfo) =>{
    return {
        type : ADD_BOOKING,
        payload: bookinInfo
    }
}
export const removeBooking = (id) =>{
    return {
        type : REMOVE_BOOKING,
        payload: id
    }
}