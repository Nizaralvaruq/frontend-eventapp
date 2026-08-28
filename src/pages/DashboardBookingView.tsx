import React, { useEffect, useState } from "react";
import CustomFetch from "../config/db";
import { BookingType } from "../types/types";
import { Calendar, MapPin, User } from "lucide-react";
import formatDateTime from "../config/datetime";
import { toast } from "react-toastify";

const DashboardBookingView = () => {
  const [booking, setBooking] = useState<BookingType[]>([]);
  const getBookingEvent = async () => {
    try {
      const response = await CustomFetch.get("/booking/user");
      setBooking(response.data.bookings);
    } catch (error) {
      console.log(error);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      const confirm = window.confirm('yakin ingin cancel')
      if (confirm) {
        await CustomFetch.delete(`/booking/${id}`)
        toast.success('berhasil cancel event')
        getBookingEvent()
      }
      return;
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    getBookingEvent();
  }, []);

  if (!booking.length) {
    return (
      <>
        <div className="mb-6">
          <div>
            <h1 className="text-2xl font-bold">Booking</h1>
            <p>Event yang di ikuti</p>
          </div>
        </div>
        <h1 className="text-xl font-bold my-5">Belom ada booking yang di ikuti</h1>
      </>
    );
  }
  return (
    <>
      {/*header*/}
      <div className="mb-6">
        <div>
          <h1 className="text-2xl font-bold">Booking</h1>
          <p>Event yang di ikuti</p>
        </div>
      </div>
      {/*table*/}
      <div className="overflow-x-auto mt-5 rounded-xl shadow-xl">
        <table className="min-w-full">
          <thead className="bg-slate-200">
            <tr>
              <th className="px-4 py-3 text-left">No</th>
              <th className="px-4 py-3 text-left">Booking Code</th>
              <th className="px-4 py-3 text-left">Event</th>
              <th className="px-4 py-3 text-left">Action</th>
            </tr>
          </thead>
          <tbody>
            {booking.map((item, index) => (
              <tr key={item.ID} className="border-b hover:bg-slate-50">
                <td className="px-4 py-3">{index + 1}</td>
                <td className="px-4 py-3">{item.bookingCode}</td>
                <td className="px-4 py-3">
                  <div className="flex gap-x-2 items-center">
                    <img
                      src={item.event.image}
                      alt={item.event.name}
                      className="h-16 w-24 rounded-lg object-cover"
                    />
                    <div className="flex flex-col gap-y-2">
                      <p className="font-semibold">{item.event.name}</p>
                      <div className="flex gap-x-2">
                        <MapPin className="text-blue-500 size-5" />
                        <p className="text-gray-400 text-sm">Location {item.event.location}</p>
                      </div>
                      <div className="flex gap-x-2">
                        <Calendar className="text-blue-500 size-5" />
                        <p className="text-gray-400 text-sm">
                          Datetime {formatDateTime(item.event.datetime)}
                        </p>
                      </div>
                      <div className="flex gap-x-2">
                        <User className="text-blue-500 size-5" />
                        <p className="text-gray-400 text-sm"> Posted {item.event.user?.name}</p>
                      </div>
                      <p className="line-clamp-2 text-sm text-gray-500">
                        {item.event.description.substring(0, 50)}...
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => handleDelete(item.ID)} className="rounded cursor-pointer bg-red-500 px-3 py-2 text-white">
                    Cancel
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default DashboardBookingView;
