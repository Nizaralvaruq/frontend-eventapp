import React, { useState, useEffect } from 'react';
import CustomFetch from '../config/db';


interface EventData {
    ID: number;
    name: string;
    description: string;
    location: string;
    image: string;
    datetime: string;
}

const SectionEvent = () => {
    const [events, setEvents] = useState<EventData[]>([]);
    const [loading, setLoading] = useState(false);

    const FetchEventLatest = async()=>{
        setLoading(true)
        try {
            const response = await CustomFetch.get('/events',{ params : { limit : 3, offset : 0 }});
            console.log(response.data.events)
            setEvents(response.data.events)
        }
        catch (error){
            console.log(error)
        }
        finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        FetchEventLatest();
    }, []);

    const defaultEvents: EventData[] = [
        {
            ID: 1,
            name: "Prompt Engineers Meetup",
            description: "Bridging the gap between human intent and machine understanding through expert prompt design and interactive sessions.",
            location: "San Francisco, CA",
            image: "https://images.unsplash.com/photo-1543269865-0a740d43b90c?q=80&w=800&h=400&auto=format&fit=crop",
            datetime: "2026-09-10T18:00:00Z"
        },
        {
            ID: 2,
            name: "Data Science Summit",
            description: "Deep dive into the latest AI models, data analytics pipelines, and state-of-the-art neural network architectures.",
            location: "New York, NY",
            image: "https://images.unsplash.com/photo-1714976326351-0ecf0244f0fc?q=80&w=800&h=400&auto=format&fit=crop",
            datetime: "2026-10-15T09:00:00Z"
        },
        {
            ID: 3,
            name: "Software Craftsmanship",
            description: "Building resilient, scalable, and high-performance applications with modern engineering principles and frameworks.",
            location: "London, UK",
            image: "https://images.unsplash.com/photo-1736220690062-79e12ca75262?q=80&w=800&h=400&auto=format&fit=crop",
            datetime: "2026-11-20T10:00:00Z"
        }
    ];

    const getEvent = (index: number): EventData => {
        return events[index] || defaultEvents[index];
    };

    const event1 = getEvent(0);
    const event2 = getEvent(1);
    const event3 = getEvent(2);

    const formatDate = (dateStr: string) => {
        try {
            const date = new Date(dateStr);
            return date.toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric'
            });
        } catch {
            return dateStr;
        }
    };

    return (
        <section className="bg-slate-50 py-20 px-4 md:px-8 border-t border-slate-100">
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap');

                * {
                    font-family: 'Poppins', sans-serif;
                }
            `}</style>

            <div className="max-w-6xl mx-auto">
                <h1 className="text-3xl font-bold text-slate-800 text-center mx-auto tracking-tight">Our Latest Events</h1>
                <p className="text-sm text-slate-500 text-center mt-2 max-w-lg mx-auto">
                    A visual collection of our most recent works and upcoming gatherings - each designed with intention, learning, and style.
                </p>

                {loading ? (
                    <div className="flex items-center justify-center h-100 w-full mt-10">
                        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
                    </div>
                ) : (
                    <div className="flex items-center gap-6 h-100 w-full max-w-5xl mt-10 mx-auto">
                        {/* Event 1 */}
                        <div className="relative group grow transition-all w-56 h-100 duration-500 hover:w-full rounded-2xl overflow-hidden shadow-lg border border-slate-100 bg-white">
                            <img className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                                src={event1.image}
                                alt={event1.name} />
                            <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/40 to-transparent flex flex-col justify-end p-8 text-white transition-opacity duration-300">
                                <div className="flex items-center justify-between gap-2 mb-2">
                                    <span className="text-xs font-semibold px-2.5 py-1 bg-indigo-500/80 rounded-full backdrop-blur-sm">
                                        {formatDate(event1.datetime)}
                                    </span>
                                    <span className="text-xs text-slate-300">
                                        {event1.location}
                                    </span>
                                </div>
                                <h2 className="text-2xl font-bold mb-2 group-hover:text-indigo-300 transition-colors duration-200">{event1.name}</h2>
                                <p className="text-sm text-slate-200 line-clamp-2 md:line-clamp-none opacity-90">{event1.description}</p>
                            </div>
                        </div>

                        {/* Event 2 */}
                        <div className="relative group grow transition-all w-56 h-100 duration-500 hover:w-full rounded-2xl overflow-hidden shadow-lg border border-slate-100 bg-white">
                            <img className="h-full w-full object-cover object-right transition-transform duration-500 group-hover:scale-105"
                                src={event2.image}
                                alt={event2.name} />
                            <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/40 to-transparent flex flex-col justify-end p-8 text-white transition-opacity duration-300">
                                <div className="flex items-center justify-between gap-2 mb-2">
                                    <span className="text-xs font-semibold px-2.5 py-1 bg-indigo-500/80 rounded-full backdrop-blur-sm">
                                        {formatDate(event2.datetime)}
                                    </span>
                                    <span className="text-xs text-slate-300">
                                        {event2.location}
                                    </span>
                                </div>
                                <h2 className="text-2xl font-bold mb-2 group-hover:text-indigo-300 transition-colors duration-200">{event2.name}</h2>
                                <p className="text-sm text-slate-200 line-clamp-2 md:line-clamp-none opacity-90">{event2.description}</p>
                            </div>
                        </div>

                        {/* Event 3 */}
                        <div className="relative group grow transition-all w-56 h-100 duration-500 hover:w-full rounded-2xl overflow-hidden shadow-lg border border-slate-100 bg-white">
                            <img className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                                src={event3.image}
                                alt={event3.name} />
                            <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/40 to-transparent flex flex-col justify-end p-8 text-white transition-opacity duration-300">
                                <div className="flex items-center justify-between gap-2 mb-2">
                                    <span className="text-xs font-semibold px-2.5 py-1 bg-indigo-500/80 rounded-full backdrop-blur-sm">
                                        {formatDate(event3.datetime)}
                                    </span>
                                    <span className="text-xs text-slate-300">
                                        {event3.location}
                                    </span>
                                </div>
                                <h2 className="text-2xl font-bold mb-2 group-hover:text-indigo-300 transition-colors duration-200">{event3.name}</h2>
                                <p className="text-sm text-slate-200 line-clamp-2 md:line-clamp-none opacity-90">{event3.description}</p>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
};

export default SectionEvent;
