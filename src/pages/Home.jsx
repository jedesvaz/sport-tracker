// src/pages/Home.jsx
import { useNavigate } from 'react-router-dom';
import ActivityList from '../components/ActivityList';

function Home() {
    const navigate = useNavigate();

    const handleSelect = (activity) => {
        navigate('/registro', { state: { activity } });
    };

    return (
        <div>
            <ActivityList onSelect={handleSelect} />
        </div>
    );
}

export default Home;