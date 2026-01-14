import { Link } from "react-router-dom";

const NavBAr = () => {
    return ( 
           <div className="hero">
            <div className="nav">
                <div className="logos">
                    <Link to="/"><div className="logo2"></div></Link>
                    <Link to="/"><div className="logo"></div></Link>
                    
                </div>
                <div className="Menus">
                    <ul>
                       <li><Link to="/register">Student</Link></li>
                        <li><Link to="/supervisor">Supervisor</Link></li>
                        <li><Link to="/admin-login">Admin</Link></li>
                    </ul>
                </div>
               
            </div>
        </div>
     );
}
 
export default NavBAr;