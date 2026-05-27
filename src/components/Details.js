import { useLocation } from 'react-router-dom'
import { useEffect,useState } from 'react'
function Details(){
    const location  = useLocation();
    const item = location.state;
    const [description, setDescription] = useState("");

    useEffect(() => {
        fetch(
            `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(item.title)}`
        )
        .then((res) => res.json())
        .then((data) => {
            const words = data.extract.split(" ");

            const shortDesc = words
                .join(" ");

            setDescription(shortDesc + "...");
        });
    }, [item.title]);
    return(<div className = "detail">
            <div className = "image-detail">
            <img src = {item.image} alt = {item.title} />
            <h2>{item.title}</h2>
            </div>  
            <div className = "image-desc">
            <h2>{item.title}</h2>
            <p>{description}</p>
            </div>
        </div>);
}
export default Details;