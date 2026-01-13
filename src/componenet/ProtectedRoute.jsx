import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {

    const ProtectedRoute = {children}

    const nagivate = useNavigate();
    const username = 'admin'
    const password = '123'

    let client_username = 'admin'
    let client_password = '123'


    useEffect(() => {
    if(username !== client_username || password !== client_password){
        nagivate('/signin')
        console.log('called');

    }
 }, [])


    
    return ( 
        <>
              {children}
        </>
     );
}
 
export default ProtectedRoute;