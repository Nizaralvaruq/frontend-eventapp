import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { EventType } from "../../types/types";
import CustomFetch from "../../config/db";
import EventForm from "../../components/EventForm";
import { toast } from "react-toastify";

const UpdateEvent = () => {
  const { id } = useParams();
  const [event, setEvent] = useState<EventType>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const navigate = useNavigate();

  const getEventById = async () => {
    try {
      setLoading(true);
      const response = await CustomFetch.get(`/events/${id}`);
      setEvent(response.data.event);
      setError(null);
    } catch (err) {
      console.error("Error fetching event:", err);
      setError("Gagal load event");
      toast.error("Gagal load event");
    } finally {
      setLoading(false);
    }
  };
  const updateEventbyId = async (formData: FormData) => {
    try {
      await CustomFetch.put(`/events/${id}`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      toast.success("Event berhasil di update");
      navigate("/dashboard/events");
    } catch (error) {
      toast.error("gagal update event");
    }
  };

  useEffect(() => {
    if (id) {
      getEventById();
    }
  }, [id]);

  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="mb-6 text-2xl font-bold">UpdateEvent</h1>
      {loading && <p className="text-center text-gray-500">Loading...</p>}
      {error && <p className="text-center text-red-500">{error}</p>}
      {event && (
        <EventForm
          initialValues={{
            name: event.name,
            description: event.description,
            location: event.location,
            datetime: event.datetime.substring(0, 16),
            image: event.image,
          }}
          onSubmit={updateEventbyId}
        />
      )}
    </div>
  );
};
export default UpdateEvent;
