import Home from '../../icons/home.svg'
import Notification from '../../icons/notification.svg'
import Logo from '../../images/logo.svg'
import Avatar from '../../images/avatars/avatar_1.png'
import { Link } from 'react-router-dom'
import Logout from '../auth/Logout'

export default function Header() {
    return (
        <nav className="sticky top-0 z-50 border-b border-[#3F3F3F] bg-mediumDark py-4">
            <div className="container flex flex-col items-center justify-between gap-6 sm:flex-row">
                {/* <!-- Logo --> */}
                <Link to='/' >
                    <img className="max-w-25 rounded-full lg:max-w-32.5" src={Logo} />
                </Link>
                {/* <!-- nav links  --> */}

                <div className="flex items-center space-x-4">
                    <Link to='/' className="btn-primary">
                        <img src={Home} alt="Home" />
                        Home
                    </Link>
                    <button className="icon-btn">
                        <img src={Notification} alt="Notification" />
                    </button>

                    <Logout /> 

                    <button className="flex-center ml-8! gap-3">
                        <span className="text-lg font-medium lg:text-xl">Sumit</span>
                        <img className="max-h-8 max-w-8 lg:max-h-11 lg:max-w-11"
                            src={Avatar} alt="" />
                    </button>
                </div>
                {/* <!-- nav links ends --> */}
            </div>
        </nav>
    )
}
