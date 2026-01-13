import NavItem from "./NavItem";
import { useNavigate } from "react-router-dom";
import '../index.css';




const Navbar = () => {
    const navItems = [
        {
            label: "Home",
            path: "/home",
            classes: "text-white"
        },
        { 
            label: "About",
            path: "/about",
            classes: "text-white"
        },
        {
            label: "Contact",
            path: "/contact",
            classes: "text-white"
        },
        {
            label: "Service",
            path: "/service",
            classes: "text-white"
        }
    ];

    const navigate = useNavigate();


    return ( 
        <nav className="navbar">
            <ul className="nav-list">
                {navItems.map(item => (
                    <NavItem 
                    key={item.label}
                    path={item.path}
                    label={item.label} 
                    className="text-white"
                    />
                ))}


            </ul>

            <button onClick={() => navigate('/signin')}>Sign In</button>
            <button onClick={() => navigate('/signup')}>Sign Up</button>
            
        </nav>
     );
}
 
export default Navbar;