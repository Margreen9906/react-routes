import { useSearchParams } from "react-router-dom";

const Dashboard = () => {

    const [params] = useSearchParams()
    const page = params.get('page')
    const pageSize = params.get('page_size')
    return ( 
        <>
            <h1>Dashboard Page</h1>
             <h3>Page: {page}</h3>
            <h3>Page Size: {pageSize}</h3>
        </>
     );
}
 
export default Dashboard;