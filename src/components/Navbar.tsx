import React from 'react'
import { Link } from 'react-router-dom';
import useAuthStore from '../store/auth.store';

const Navbar = () => {
const [menuOpen, setMenuOpen] = React.useState(false);
const { token } = useAuthStore();

    return (
        <nav className='fixed top-0 z-100 backdrop-blur-sm flex items-center justify-between w-full md:px-16 lg:px-24 xl:px-32 py-4'>
            <a href='https://prebuiltui.com' aria-label='Prebuilt UI Logo'>
                <img src="/image/logo.png" alt="Logo" className="h-12 w-auto" />
            </a>

            {/* MENU LINKS */}
            <div className={`max-md:absolute max-md:bg-green-500 max-md:h-196.25 max-md:overflow-hidden max-md:transition-[width] max-md:duration-300 max-md:top-0 max-md:left-0 max-md:flex-col max-md:justify-center max-md:text-lg max-md:backdrop-blur flex items-center gap-8 font-medium ${menuOpen ? 'max-md:w-full' : 'max-md:w-0'}`}>
                    <Link to='/'>Home</Link>
            <Link to='/event'>Events</Link>
            {token ? (
            <Link to="/dashboard" className="md:hidden">
            Dashboard
            </Link>
            ) : (
            <Link to="/login" className="md:hidden">
            Login
            </Link>
            )
            
            }        
                    <button aria-label='close menu' className='size-6 md:hidden' onClick={() => setMenuOpen(false)}>
                        <svg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round' className='lucide lucide-x'>
                            <path d='M18 6 6 18M6 6l12 12' />
                        </svg>
                    </button>
                </div>

        {token ? (
                <Link to='/dashboard' className='max-md:hidden px-6 py-2 bg-blue-500 hover:bg-blue-600 transition active:scale-95 rounded-full border border-gray-600'>
                    Dashboard
                </Link>
        ):(
                <Link to='/login' className='max-md:hidden px-6 py-2 bg-white hover:bg-gray-200 transition active:scale-95 rounded-full border border-gray-600'>
                    Login
                </Link>
            )
                }

                {/* BURGER MENU */}
                <button aria-label='menu burger' className='size-6 md:hidden' onClick={() => setMenuOpen(true)}>
                    <svg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round' className='lucide lucide-align-justify'>
                        <path d='M3 12h18M3 18h18M3 6h18' />
                    </svg>
                </button>
            </nav>
)
}

export default Navbar