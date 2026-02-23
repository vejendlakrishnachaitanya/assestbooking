import React, { useState } from "react";
import API from "../api/api.jsx";

const BookSeat = () => {
    const [seat, setSeat] = useState("");
    const [date, setDate] = useState("");

    // Get today's date in YYYY-MM-DD format
    // This serves as the 'min' value to grey out past dates
    const today = new Date().toLocaleDateString('en-CA');

    const book = async () => {
        if (!date) {
            alert("Please select a date.");
            return;
        }

        const userId = localStorage.getItem("userId");
        const assetId = 1; // You need a valid assetId for the SEAT area

        try {
            // Updated to match your BookingController.createBooking parameters
            await API.post(`/bookings?userId=${userId}&assetId=${assetId}&seatNo=${seat}&date=${date}`);
            alert("Booked Successfully");
        } catch (err) {
            // Displays the "Past date" error from the backend if validation fails
            alert(err.response?.data?.error || "Booking failed");
        }
    };

    return (
        <div style={{ padding: "20px", textAlign: "center" }}>
            <h2>Book Seat</h2>
            <div style={{ marginBottom: "15px" }}>
                <label style={{ display: "block", marginBottom: "5px" }}>Select Date:</label>
                <input
                    type="date"
                    value={date}
                    min={today} // Native browser behavior: greys out past dates
                    onChange={(e) => setDate(e.target.value)}
                    style={{ padding: "8px", borderRadius: "4px", border: "1px solid #ccc" }}
                />
            </div>
            <div style={{ marginBottom: "15px" }}>
                <input
                    placeholder="Seat Number"
                    value={seat}
                    onChange={(e) => setSeat(e.target.value)}
                    style={{ padding: "8px", borderRadius: "4px", border: "1px solid #ccc" }}
                />
            </div>
            <button
                onClick={book}
                style={{ padding: "10px 20px", background: "#4e73df", color: "white", border: "none", borderRadius: "5px", cursor: "pointer" }}
            >
                Book
            </button>
        </div>
    );
};

export default BookSeat;