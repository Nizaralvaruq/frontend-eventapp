import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import CustomFetch from "../config/db";
import { Calendar, DollarSign, Loader, MapPin, UserIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { EventType } from "../types/types";
import formatDateTime from "../config/datetime";
import useAuthStore from "../store/auth.store";
import ModelDialog from "../components/ModelDialog";

const DetailPage = () => {
  const { id } = useParams();
  const [loading, setLoading] = useState(false);
  const [notFound, setNotFound] = useState(false);
  const [eventData, setEventData] = useState<EventType>();

  const [phone, setPhone] = useState("");
  const { token, user } = useAuthStore();
  const [isOpen, setOpen] = useState(false);

  const FetchDetailEvent = async () => {
    setLoading(true);
    try {
      const response = await CustomFetch.get(`/events/${id}`);
      setEventData(response.data.event);
    } catch (error: any) {
      if (error.response.status == 404) {
        setNotFound(true);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    FetchDetailEvent();
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto my-32 min-h-screen px-8">
        <div className="flex items-center justify-center min-h-screen">
          <p className="animate-spin">
            <Loader size={40} color="blue" />
          </p>
        </div>
      </div>
    );
  }

  if (notFound) {
    return (
      <div className="max-w-6xl mx-auto my-32 min-h-screen px-8">
        <div className="flex flex-col items-center justify-center text-sm max-md:px-4">
          <h1 className="text-8xl md:text-9xl font-bold text-indigo-500">404</h1>
          <div className="h-1 w-16 rounded bg-indigo-500 my-5 md:my-7"></div>
          <p className="text-2xl md:text-3xl font-bold text-gray-800">Page Not Found</p>
          <p className="text-sm md:text-base mt-4 text-gray-500 max-w-md text-center">
            The page you are looking for might have been removed, had its name changed, or is
            temporarily unavailable.
          </p>
          <div className="flex items-center gap-4 mt-6">
            <Link
              to="/event"
              className="bg-red-500 rounded-md hover:bg-red-700 cursor-pointer px-4 py-2 text-white "
            >
              Return Home
            </Link>
          </div>
        </div>
      </div>
    );
  }
  return (
    <section className="max-w-6xl mx-auto my-32 min-h-screen px-8">
      {eventData && (
        <div className="mx-auto max-w-5xl p-6">
          <img
            src={eventData.image}
            className="w-full h-auto object-contain"
            alt={eventData.name}
          />
          <h1 className="mt-6 text-4xl font-bold text-slate-800">{eventData.name}</h1>
          <p className="mt-4 text-gray-500 flex gap-x-2">
            <MapPin /> {eventData.location}
          </p>
          <p className="mt-4 text-gray-500 flex gap-x-2">
            <Calendar /> {formatDateTime(eventData.datetime)}
          </p>
          <p className="mt-4 text-gray-500 flex gap-x-2">
            <DollarSign /> Free
          </p>
          <p className="mt-4 text-gray-500 flex gap-x-2">
            <UserIcon /> Posted by {eventData.user?.name}
          </p>
          <div className="mt-6 leading-8">{eventData.description}</div>
          <p className="text-xs mt-6 text-zinc-500">
            Created on {formatDateTime(eventData.CreatedAt)}
          </p>
          {token && user && user.id !== eventData.user.ID ? (
            <button
            onClick={() => setOpen(true)}
              className="mt-8 rounded-lg w-full cursor-pointer bg-blue-500 px-6 py-3 text-white hover:bg-blue-600">
              Booking Event
            </button>
          ) : null}

          <ModelDialog onClose={() =>setOpen(false)}
          isOpen={isOpen}
          title={`Booking Event ${eventData.name}`}>
          <h1>tesn123</h1>
          </ModelDialog>
        </div>
      )}
    </section>
  );
};

export default DetailPage;
