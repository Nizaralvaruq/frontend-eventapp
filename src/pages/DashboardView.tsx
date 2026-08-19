import useAuthStore from '../store/auth.store';

const DashboardView = () => {
    const { user } = useAuthStore(); 
    return <div> Hai {user?.name} Selamat datang! </div>
    }
export default DashboardView;