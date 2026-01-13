import { useParams } from "react-router-dom";
const About = () => {
    const { section, id } = useParams();
    return ( 
        <>
            <h1>About Page</h1>
            <p>ID: {id}</p>
            <p>Section: {section}</p>
        </>
     );
}
 
export default About;