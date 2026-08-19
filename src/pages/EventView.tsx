import React, { ChangeEvent, useEffect, useState } from 'react'
import { MapPin, DollarSign, Calendar, UserIcon, Search } from 'lucide-react'
import CustomFetch from '../config/db'
import formatDateTime from '../config/datetime'
import { type EventType } from '../types/types';
import { useNavigate, useSearchParams } from 'react-router-dom';
import Pagination from '../components/Pagination';

const EventView = () => {

    const [events, setEvents] = useState<EventType[]>([]);
    const [totalPage, setTotaltPage] = useState(1);
    const [totalEvent, setTotalEvent] = useState(1);
    const [searchParams, setSearchParams] = useSearchParams();

    const search = searchParams.get('search') || ''
    const page = Number(searchParams.get('page')) || 1
    
    const changeSearch = (value:string) =>{
        setSearchParams({
            page: '1',
            search: value
        })
        
    }

    const changePage = (value:number) =>{
        setSearchParams({
            page: value.toString(),
            search: search
        })
    }

    const navigate = useNavigate()
    
    const handleDetail = (id: number) => {
        navigate(`/event/${id.toString()}`);
    };

    const getEventsData = async () =>{
        try {
            const response = await CustomFetch.get('/events', {params:{ 
                limit: 6, 
                page: page, 
                search: search 
            }})

            setEvents(response.data.events);
            setTotaltPage(response.data.total_pages);
            setTotalEvent(response.data.total_rows);
            
        } catch (error) {
            console.log(error)
        }
    }
    useEffect(() => {
        getEventsData();
    }, [page, search]);
    return (
        <section className='max-w-6xl mx-auto my-32 min-h-screen px-8'>
            {/*searching*/}
            <div className='flex justify-between my-12'>
                <h1 className='text-lg font-bold'>Jumplah Event {totalEvent}</h1>
                <div className='w-full max-w-sm gap-3 flex items-center'>
                    <div className='flex item-center h-full w-full text-sm text-gray-500 bg-white border border-gray-500/30 rounded'>
                    <button type="button" className='h-full px-3'>
                        <Search/>
                    </button>
                    <input type='text' className='outline-none bg-transparent h-full w-full' placeholder='Searching Event...' value={search}
                    onChange={(e:ChangeEvent<HTMLInputElement>)=>
                        changeSearch(e.target.value)}
                    />
                    </div>
                </div>
            </div>
            {/*Card*/}
            <div className="grid grid-cols-3 gap-4">
            {events.map((item)=>(
                <div key={item.ID} className="p-4 bg-white border border-gray-200 hover:-translate-y-1 transition duration-300 rounded-lg shadow shadow-black/10 max-w-80">
            <img className="rounded-md max-h-40 w-full object-cover" src={item.image} alt="officeImage" />
            <h1 className="text-lg font-semibold">{item.name}</h1>
            <p className="text-zinc-400 text-sm/6 mt-2 ml-2 mb-2">
                {item.description.substring(0,70) + "..."}
            </p>
            <div className='flex flex-col gap-2'>
                <div className='flex items-center gap-1'>
                    <MapPin className="text-blue-300 size-4"/>
                    <p className='text-zinc-400 text-sm/6'>{item.location}</p>
                </div>
                <div className='flex items-center gap-1'>
                    <DollarSign className="text-blue-300 size-4"/>
                    <p className='text-zinc-400 text-sm/6'>Free</p>
                </div>
                <div className='flex items-center gap-1'>
                    <Calendar className="text-blue-300 size-4"/>
                    <p className='text-zinc-400 text-sm/6'>{formatDateTime(item.datetime)}</p>
                </div>
                <div className='flex items-center gap-1'>
                    <UserIcon className="text-blue-300 size-4"/>
                    <p className='text-zinc-400 text-sm/6'>{item.user?.name}</p>
                </div>
                <button className='bg-blue-500 rounded-lg mt-2 hover:bg-blue-800 text-white px-4 py-2 cursor-pointer' type='button' 
                onClick={()=>handleDetail(item.ID)}>
                    Details
                </button>
            </div>
        </div>
            ))}
            </div>
            {/*Pagination*/}
            <Pagination page={page} totalPage={totalPage} onPage={changePage}/>
        </section>
    )
}

export default EventView