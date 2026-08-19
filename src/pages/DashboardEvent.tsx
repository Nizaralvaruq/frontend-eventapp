import React, { useEffect, useState } from 'react'
import CustomFetch from '../config/db'
import { EventType } from '../types/types'
import { Link } from 'react-router-dom'
import { Pencil, PlusCircle, Trash2 } from 'lucide-react'
import { toast } from 'react-toastify'
import formatDateTime from '../config/datetime'

const DashboardEvent = () => {
    const [events, setEvents] = useState<EventType[]>([])
    const getEventbyUser = async () => {
        const response = await CustomFetch.get('/events/user')
        setEvents(response.data.events)
    }
const handleDeleteEvent = async (id: number) => {
    try {
        const confirm = window.confirm('yakin ingin hapus?');
        if(confirm) {
            await CustomFetch.delete(`/events/${id}`)
        toast.success('delete event berhasil')
        getEventbyUser();
        }
        return;

    } catch (error) {
        console.log(error)

    }
}
    useEffect(() => {
        getEventbyUser()
    }, [])

    return (
    <>
        <div className="mb-6 flex items-center justify-between">
            <div>
                <h1 className="text-2xl font-bold">Events</h1>
                <p className="text-gray-600">Manage your events</p>
            </div>
            <Link
                to={"/dashboard/events/create"}
                className='rounded-lg bg-blue-500 px-5 py-3 text-white'>
            <PlusCircle />
            </Link>
        </div>
            {/*table*/}
            <div className='overflow-x-auto mt-5 rounded-xl shadow-xl'>
                <table className='min-w-full'>
                    <thead className='bg-slate-200'>
                        <tr>
                            <th className='px-4 py-3 text-left'>No</th>
                            <th className='px-4 py-3 text-left'>Image</th>
                            <th className='px-4 py-3 text-left'>Event</th>
                            <th className='px-4 py-3 text-left'>Location</th>
                            <th className='px-4 py-3 text-left'>Date</th>
                            <th className='px-4 py-3 text-left'>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {events.map((item, index) => (
                            <tr key={item.ID} className='border-b hover:bg-slate-100'>
                                <td className='px-4 py-3'>{index + 1}</td>
                                <td className='px-4 py-3'>
                                    <img src={item.image} alt={item.name} className='h-14 w-22 rounded-lg object-cover shadow-md'
                                    />

                                </td>
                                <td className='px-4 py-3'>
                                    <p className='font-semibold'>{item.name}</p>
                                    <p className='line-clamp-2 text-sm text-gray-500'>{item.description.substring(0,300)}.....</p>
                                </td>
                                <td className='px-4 py-3'>{item.location}</td>
                                <td className='px-4 py-3'>{formatDateTime(item.datetime)}</td>
                                <td className='px-4 py-3'>
                                    <td className='flex justify-center gap-2'>
                                        <Link to={`/dashboard/events/${item.ID}/edit`}
                                            className='cursor-pointer rounded-lg bg-blue-500 px-5 py-2 text-white'>
                                                <Pencil />
                                        </Link>
                                        <button className='cursor-pointer rounded-lg bg-red-500 px-5 py-2 text-white'
                                        onClick={() => handleDeleteEvent(item.ID)}
                                        >
                                            <Trash2 />
                                        </button>
                                    </td>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
    </>
)
}

export default DashboardEvent
