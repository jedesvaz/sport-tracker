import ActivityList from './components/ActivityList';

function App() {
    const handleSelect = (activity) => {
        console.log('Seleccionaste:', activity);
    };

    return (
        <div className="bg-gray-900 min-h-screen">
            <h1 className="text-white text-3xl font-bold p-6">Sport Tracker</h1>
            <ActivityList onSelect={handleSelect} />
        </div>
    );
}

export default App;