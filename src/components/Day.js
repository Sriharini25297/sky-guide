import daysky from "../asset/daysky.jpg"
import daySkyData from "../data/DayData.js";
import { useNavigate } from "react-router-dom";
function Day(){
    const navigate = useNavigate()
    return(
    <div className = "image-container" style = {{backgroundImage : `url(${daysky})`}}>
    <div className = "text-overlay">
    <h1>Day Sky</h1>
    <p>A clear, blue sky is the ultimate source of happiness and rejoicing. Also, it narrates great stories with its color and pattern. Hence, the viewer always enjoys whatever is happening in the sky. Here are some blue sky quotes that will motivate you in a multitude of ways.</p>
    </div>
    <div className = "grid">
    {daySkyData.map((item) => (
        <div className = "card" key = {item.id}>
            <img src = {item.image} alt={item.title}/>
            <h2>{item.title}</h2>
            <p>{item.description}</p>
             <button
        onClick={() =>
            navigate("/details", {
                state: item
            })
        }
    >
        View More
    </button>
        </div>

    ))}
    </div>
    </div>
);
}
export default Day;