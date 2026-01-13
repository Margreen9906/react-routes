import { useNavigate } from "react-router-dom";
const NotFound = () => {

    const navigate = useNavigate();
    const goBack = () => {
        navigate('/home')
    }
    return ( 
        <>
          <div className="not-found">
            <h1>404 - Page Not Found</h1>
            <p>The page you are looking for does not exist.</p>
            <button onClick={goBack}>Go Back</button>
            </div>
        </>
     );
}
 
export default NotFound;