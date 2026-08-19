import React from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import EventForm from "../../components/EventForm";
import CustomFetch from "../../config/db";

const CreateEvent = () => {
  const navigate = useNavigate();

  const handleCreate = async (formData: FormData) => {
    try {
      await CustomFetch.post("/events", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      toast.success("berhasil membuat event");
      navigate("/dashboard/events");
    } catch (error) {
      console.error(error);
      toast.error("gagal membuat event");
    }
  };

  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="mb-6 text-2xl font-bold">Tambah Event</h1>
      <EventForm onSubmit={handleCreate} />
    </div>
  );
};

export default CreateEvent;
