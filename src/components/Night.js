import nightsky from '../asset/nightsky.jpg'
import nightSkyData from '../data/NightData'
import { useNavigate } from 'react-router-dom'

function Night(){
    const navigate = useNavigate()
    return(
        <div className = "image-container" style={{backgroundImage : `url(${nightsky})`}}>
            <div className= "text-overlay">
                <h1>Night Sky</h1>
                <p>There are few things in the world that inspire awe like the night sky. It’s truly magical to see millions of stars above you and seeing the giant expanse of the universe helps puts everything into perspective.</p>
        </div>
        <div className = "grid">
            {nightSkyData.map((item)=>(
                <div className = "card" key = {item.id}>
                <img src = {item.image} alt = {item.title} />
                <h2>{item.title}</h2>
                <p>{item.description}</p>
                <button onClick = {()=> navigate("/details",{state:item})}>View More</button>
</div>
        ))}
        </div>
        </div>
    );
}
export default Night;