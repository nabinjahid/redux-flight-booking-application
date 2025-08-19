import Frame from "../assets/icons/Frame.svg";
import Vector3 from "../assets/icons/Vector3.svg";
import Vector1 from "../assets/icons/Vector1.svg";
import { addBooking } from "../redux/booking/actions";
import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";

const BookingForm = () => {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("");
  const [guests, setGuests] = useState("");
  const [travelClass, setTravelClass] = useState("");

  const bookings = useSelector((state) => state);
  const isDisabled = bookings.length >= 3;
  const dispatch = useDispatch();

  // console.log(from, to, date, guests, travelClass);

  const handleBook = (e) => {
    e.preventDefault();
    dispatch(addBooking({ from, to, date, guests, travelClass }));
    setFrom("");
    setTo("");
    setDate("");
    setGuests("");
    setTravelClass("");
  };

  return (
    <div className="mt-[160px] mx-4 md:mt-[160px] relative">
      <div className="bg-white rounded-md max-w-6xl w-full mx-auto">
        <form onSubmit={handleBook} className="first-hero lws-inputform">
          {/* From */}
          <div className="des-from">
            <p>Destination From</p>
            <div className="flex flex-row">
              <img src={Frame} alt="" />
              <select
                value={from}
                onChange={(e) => setFrom(e.target.value)}
                className="outline-none px-2 py-2 w-full"
                name="from"
                id="lws-from"
                required
              >
                <option value="" hidden>
                  Please Select
                </option>
                <option>Dhaka</option>
                <option>Sylhet</option>
                <option>Saidpur</option>
                <option>Cox's Bazar</option>
              </select>
            </div>
          </div>

          {/* To */}
          <div className="des-from">
            <p>Destination To</p>
            <div className="flex flex-row">
              <img src={Frame} alt="" />
              <select
                value={to}
                onChange={(e) => setTo(e.target.value)}
                className="outline-none px-2 py-2 w-full"
                name="to"
                id="lws-to"
                required
              >
                <option value="" hidden>
                  Please Select
                </option>
                <option>Dhaka</option>
                <option>Sylhet</option>
                <option>Saidpur</option>
                <option>Cox's Bazar</option>
              </select>
            </div>
          </div>

          {/* Date */}
          <div className="des-from">
            <p>Journey Date</p>
            <input
              type="date"
              onChange={(e) => setDate(e.target.value)}
              value={date}
              className="outline-none px-2 py-2 w-full date"
              name="date"
              id="lws-date"
              required
            />
          </div>

          {/* Guests */}
          <div className="des-from">
            <p>Guests</p>
            <div className="flex flex-row">
              <img src={Vector1} alt="" />
              <select
                onChange={(e) => setGuests(e.target.value)}
                value={guests}
                className="outline-none px-2 py-2 w-full"
                name="guests"
                id="lws-guests"
                required
              >
                <option value="" hidden>
                  Please Select
                </option>
                <option value="1">1 Person</option>
                <option value="2">2 Persons</option>
                <option value="3">3 Persons</option>
                <option value="4">4 Persons</option>
              </select>
            </div>
          </div>

          {/* Class */}
          <div className="des-from !border-r-0">
            <p>Class</p>
            <div className="flex flex-row">
              <img src={Vector3} alt="" />
              <select
                onChange={(e) => setTravelClass(e.target.value)}
                value={travelClass}
                className="outline-none px-2 py-2 w-full"
                name="ticketClass"
                id="lws-ticketClass"
                required
              >
                <option value="" hidden>
                  Please Select
                </option>
                <option>Business</option>
                <option>Economy</option>
              </select>
            </div>
          </div>

          <button
            className={isDisabled ? "addCityDisabled" : "addCity"}
            disabled={isDisabled}
            type="submit"
            id="lws-addCity"
          >
            <svg
              width="15px"
              height="15px"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="2"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 4.5v15m7.5-7.5h-15"
              />
            </svg>
            <span className="text-sm">Book</span>
          </button>
        </form>
      </div>
    </div>
  );
};

export default BookingForm;
