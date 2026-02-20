import { useNavigate } from 'react-router-dom';
import App from '../App';

const DemographicsView = () => {
    
    const navigate = useNavigate();

    const goback = () => {
        navigate('/');
    }

    return (
        <div>
            <h1>Demographics View</h1>
            <button onClick={goback}>GO BACK </button>
        </div>
    );
}

export default DemographicsView;