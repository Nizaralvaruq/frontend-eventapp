import React, { useEffect, useState } from "react";
import { EventFormData } from "../types/types";

interface Props {
  initialValues?: Partial<EventFormData>;
  onSubmit: (values: FormData) => void;
}

const EventForm = ({ initialValues, onSubmit }: Props) => {
  const [name, setName] = useState(initialValues?.name ?? "");
  const [description, setDescription] = useState(initialValues?.description ?? "");
  const [location, setLocation] = useState(initialValues?.location ?? "");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [datetime, setDatetime] = useState(initialValues?.datetime ?? "");
  const [preview, setPreview] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const data = new FormData();
    const dateTime = new Date(datetime);

    data.append("name", name);
    data.append("description", description);
    data.append("location", location);
    data.append("datetime", dateTime.toISOString());

    if (imageFile) {
      data.append("image", imageFile);
    }

    onSubmit(data);
  };
  useEffect(() => {
    if (initialValues) {
      setName(initialValues.name!);
      setDescription(initialValues.description!);
      setLocation(initialValues.location!);
      setDatetime(initialValues.datetime!);

      if (initialValues.image) {
        setPreview(initialValues.image);
      }

    }

  }, [initialValues]);

  // Cleanup blob URL untuk mencegah memory leak
  useEffect(() => {
    return () => {
      if (preview && preview.startsWith('blob:')) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

  return (
    <form onSubmit={handleSubmit} className="space-y-5 rounded-xl p-6 shadow">
      <input
        className="w-full rounded border border-gray-500/30 p-3"
        type="text"
        placeholder="Event Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <textarea
        rows={5}
        className="w-full rounded border border-gray-500/30 px-3 py-3"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      ></textarea>

      <input
        className="w-full rounded border border-gray-500/30 p-3"
        type="text"
        placeholder="Location"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
      />

      <input
        className="w-full rounded border border-gray-500/30 p-3"
        type="datetime-local"
        value={datetime}
        onChange={(e) => setDatetime(e.target.value)}
      />

      <input
        type="file"
        accept="image/*"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (!file) return;

          setImageFile(file);
          setPreview(URL.createObjectURL(file));
        }}
        className="mt-5 w-full border border-gray-500/30 px-3 py-2"
      />

      {!preview ? (
        <div className="flex items-center gap-2 text-gray-500">
          <span className="text-2xl">🖼️</span>
          <span>No Image</span>
        </div>
      ) : (
        <img src={preview} className="h-72 w-full rounded-lg object-contain" alt="Event preview" />
      )}

      <button
        type="submit"
        className="cursor-pointer w-full rounded-lg bg-blue-600 px-6 py-3 text-white hover:bg-blue-700"
      >
        Save Event
      </button>
    </form>
  );
};

export default EventForm;
