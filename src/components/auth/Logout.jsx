
import { useNavigate } from 'react-router-dom'
import Image from '../../icons/logout.svg'
import useAuth from '../../hooks/useAuth';
export default function Logout() {

    const navigate = useNavigate()
   const { setAuth } = useAuth();
    const handelLogout = ()=>{
        setAuth({});
        navigate('/login')
    }

    return (
        <button onClick={handelLogout} className="icon-btn">
            <img src={Image} alt="Logout" />
        </button>
    )
}
