import { Menu } from 'lucide-react';
import React, { Dispatch, SetStateAction } from 'react'
import useAuthStore from '../store/auth.store';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

interface NavbarProps {
  isOpen: boolean;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
}

const NavbarDashboard = ({ isOpen, setIsOpen }: NavbarProps) => {
  const { removeTokenData } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    removeTokenData();
    toast.success('Logged out successfully');
    navigate("/");
  }
  return (
    <header className='flex h-16 items-center justify-between bg-white px-4 py-2 shadow-md'>
      <div className='flex items-center gap-4'>
        <button
          onClick={() => setIsOpen(!isOpen)}
        className='rounded-lg p-2 hover:bg-slate-100'>
          <Menu className='cursor-pointer'/>
        </button>
        <h2 className='text-lg font-semibold'>Dashboard</h2>
      </div>
      <div className='flex items-center justify-center gap-3'>
        <button onClick={() => handleLogout()} className='cursor-pointer flex rounded-lg bg-red-500 px-4 py-2 text-white hover:bg-red-700'>
          Logout
        </button>
      </div>
    </header>
  )
}

export default NavbarDashboard

