// src/pages/Login.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Login() {
    const [pin, setPin] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = (e) => {
      e.preventDefault();
      if (pin === "1234") {
        localStorage.setItem("pin", "1234");
        localStorage.setItem("loginTime", Date.now());
        navigate("/historial");
      } else {
        setError("PIN incorrecto");
      }
    };

    return (
        <div className="bg-gray-900 min-h-screen flex items-center justify-center">
            <div className="bg-gray-800 p-8 rounded-lg flex flex-col gap-4 w-80">
                <h2 className="text-white text-2xl font-bold text-center">Acceso al Historial</h2>
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <input
                        type="password"
                        value={pin}
                        onChange={(e) => setPin(e.target.value)}
                        placeholder="Ingresa tu PIN"
                        className="p-2 rounded-lg bg-gray-700 border border-gray-600 text-white focus:outline-none"
                    />
                    {error && <span className="text-red-400 text-sm">{error}</span>}
                    <button
                        type="submit"
                        className="bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg"
                    >
                        Entrar
                    </button>
                </form>
            </div>
        </div>
    );
}

export default Login;