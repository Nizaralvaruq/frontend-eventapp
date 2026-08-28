import React, { useEffect, useState } from 'react'
import CustomFetch from '../config/db'
import { EventType } from '../types/types'
import { Link } from 'react-router-dom'
import { Pencil, PlusCircle, Trash2, User2 } from 'lucide-react'
import { toast } from 'react-toastify'
import formatDateTime from '../config/datetime'
import ModalDialog from '../components/ModelDialog'

const DashboardEvent = () => {
    const [events, setEvents] = useState<EventType[]>([])
    const [isOpen, setIsOpen] =useState(false)
    const [eventDetail, setEventDetail] =useState<EventType>()

    const getEventDetail = async (id: number) => {
        setIsOpen(true)
        try {
            const response= await CustomFetch.get(`/events/${id}`)
            setEventDetail(response.data.event)
        } catch (error) {
            console.log(error)
        }
    }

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
        if(eventDetail) {
            getEventDetail(eventDetail.ID)
        }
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
                                    <div className='flex justify-center gap-2'>
                                    <button onClick={() => getEventDetail(item.ID)}
                                        className='rounded cursor-pointer bg bg-gray-500 px-3 py-2 text-white'>
                                            <User2 />
                                        </button>
                                        <Link to={`/dashboard/events/${item.ID}/edit`}
                                            className='cursor-pointer rounded-lg bg-blue-500 px-5 py-2 text-white'>
                                                <Pencil />
                                        </Link>
                                        <button className='cursor-pointer rounded-lg bg-red-500 px-5 py-2 text-white'
                                        onClick={() => handleDeleteEvent(item.ID)}
                                        >
                                            <Trash2 />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            {eventDetail && (
                <>
                {eventDetail.listBooking?.length ?(
                    <ModalDialog onClose={() =>setIsOpen(false)} isOpen={isOpen}title='list pendaftaran event'>
                        <h1 className='text-blue-500 font-semibold'>
                            {eventDetail.name}
                        </h1>
                            <div className='overflow-x-auto mt-3 rounded-xl shadow-xl'>
                                <table className='min-w-full'>
                                    <thead className='bg-slate-50'>
                                        <th className='px-3 py-2'>No</th>
                                        <th className='px-3 py-2'>Booking Code</th>
                                        <th className='px-3 py-2'>Name</th>
                                        <th className='px-3 py-2'>Phone</th>
                                    </thead>
                                    <tbody>
                                        {eventDetail.listBooking?.map((item, index)=>(
                                            <tr key={item.ID} className='border-b hover:bg-slate-50'>
                                                <td className='px-3 py-2 text-center'>{index+1}</td>
                                                <td className='px-3 py-2 text-center'>{item.bookingCode}</td>
                                                <td className='px-3 py-2 text-center'>{item.user.name}</td>
                                                <td className='px-3 py-2 text-center'>{item.phone}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                    </ModalDialog>
                ):(
                    <ModalDialog onClose={() =>setIsOpen(false)} isOpen={isOpen}title='list pendaftaran event'>
                        <h1 className='font-semibold text-lg'>Belom ada yang medaftar di Event <span className='text-blue-500'>{eventDetail.name}</span>

                        </h1>
                    </ModalDialog>
                )}
                </>
            )}
    </>
)
}

export default DashboardEvent
