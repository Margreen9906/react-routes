import { serviceData } from "./data";
import { Link } from "react-router-dom";
import '../index.css';
const Service = () => {
   
        
    return (  
        <>
            <h1>Service Page</h1>
            <ul className="service-list">
                {serviceData.map(service => (
                    <li key={service.id}>
                        <Link to={`/service/${service.id}`}>{service.title}</Link>
                    </li>
                ))}
            </ul>

        </>
    );
}
 
export default Service;