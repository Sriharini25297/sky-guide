import { useNavigate } from "react-router-dom";
import beautsky from "../asset/beautsky.jpg";

export default function Main() {
    const navigate = useNavigate();

    return (
        <div
            className="whole"
            style={{
                backgroundImage: `url(${beautsky})`
            }}
        >
            <div className="heading">
                <h2>The Ultimate Basic Sky Guide</h2>

                <div className="buttons">
                    <button onClick={() => navigate("/day")}>
                        Day Sky
                    </button>

                    <button onClick={() => navigate("/night")}>
                        Night Sky
                    </button>
                </div>
            </div>
        </div>
    );
}