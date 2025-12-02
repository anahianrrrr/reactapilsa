import { useEffect, useState, useRef } from 'react';
import io from 'socket.io-client';

// Conectamos al backend (Asegúrate de que tu servidor corra en este puerto)
const socket = io('http://localhost:3000');

const ChatGlobal = () => {
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');
    const [currentUser, setCurrentUser] = useState("Anónimo");
    const messagesEndRef = useRef(null);

    useEffect(() => {
        // 1. RECUPERAR USUARIO DEL LOGIN
        const storedUser = localStorage.getItem('chatUser');
        
        if (storedUser) {
            try {
                const userObj = JSON.parse(storedUser);
                // Capitalizamos el nombre
                const name = userObj.username.charAt(0).toUpperCase() + userObj.username.slice(1);
                setCurrentUser(name);
            } catch (e) {
                console.error("Error al leer usuario", e);
            }
        }

        // 2. ESCUCHAR MENSAJES
        socket.on('chat history', (history) => {
            setMessages(history);
        });

        socket.on('chat message', (msg) => {
            setMessages((prev) => [...prev, msg]);
        });

        return () => {
            socket.off('chat history');
            socket.off('chat message');
        };
    }, []);

    // Scroll automático al último mensaje
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const sendMessage = (e) => {
        e.preventDefault();
        if (input.trim()) {
            socket.emit('chat message', { user: currentUser, text: input });
            setInput('');
        }
    };

    return (
        // Contenedor Principal estilo Signy
        <div className="flex flex-col h-[600px] w-full max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden border-2 font-sans" style={{ borderColor: '#a7c6da' }}>
            
            {/* --- HEADER --- */}
            <div className="p-4 flex justify-between items-center shadow-sm z-10" style={{ background: 'linear-gradient(to right, #2a1a73, #5f66db)' }}>
                <div className="flex items-center gap-3">
                    {/* Icono de Chat */}
                    <div className="p-2 rounded-full shadow-inner" style={{ backgroundColor: '#a6e115' }}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2a1a73" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
                        </svg>
                    </div>
                    <div>
                        <h3 className="text-white font-bold text-lg leading-none">Comunidad Signy</h3>
                        <p className="text-xs mt-1 opacity-80 text-white">Conectado al chat global</p>
                    </div>
                </div>
                
                {/* Usuario Actual */}
                <div className="flex items-center gap-2 px-3 py-1 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#a6e115" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                        <circle cx="12" cy="7" r="4"></circle>
                    </svg>
                    <span className="text-white text-sm font-medium">{currentUser}</span>
                </div>
            </div>

            {/* --- VENTANA DE MENSAJES --- */}
            <div className="flex-1 p-6 overflow-y-auto space-y-4 scroll-smooth relative" style={{ backgroundColor: '#eefcce' }}>
                {/* Patrón de fondo sutil */}
                <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(#2a1a73 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>

                {messages.length === 0 && (
                    <div className="flex flex-col items-center justify-center h-full text-center space-y-2 opacity-60">
                        <span className="text-4xl">👋</span>
                        <p className="text-lg font-medium" style={{ color: '#2a1a73' }}>Sé el primero en saludar</p>
                        <p className="text-sm" style={{ color: '#5f66db' }}>Comparte con la comunidad de Signy</p>
                    </div>
                )}

                {messages.map((msg, i) => {
                    const isMe = msg.user === currentUser;
                    return (
                        <div 
                            key={i} 
                            className={`flex flex-col max-w-[75%] relative z-10 ${isMe ? 'ml-auto items-end' : 'mr-auto items-start'}`}
                        >
                            {/* Nombre del usuario (solo si no soy yo) */}
                            {!isMe && <span className="text-xs font-bold mb-1 ml-1" style={{ color: '#5f66db' }}>{msg.user}</span>}

                            {/* Burbuja del Mensaje */}
                            <div 
                                className={`px-5 py-3 shadow-md text-sm leading-relaxed ${
                                    isMe 
                                        ? 'rounded-2xl rounded-tr-none text-[#2a1a73]' // Mis mensajes
                                        : 'rounded-2xl rounded-tl-none text-gray-700 bg-white border' // Otros
                                }`}
                                style={isMe ? { backgroundColor: '#a6e115' } : { borderColor: '#a7c6da' }}
                            >
                                {msg.text}
                            </div>
                        </div>
                    );
                })}
                <div ref={messagesEndRef} />
            </div>

            {/* --- ÁREA DE INPUT --- */}
            <form onSubmit={sendMessage} className="bg-white p-4 border-t flex gap-3 items-center" style={{ borderColor: '#a7c6da' }}>
                <input 
                    value={input} 
                    onChange={(e) => setInput(e.target.value)} 
                    placeholder="Escribe un mensaje..."
                    className="flex-1 text-gray-700 placeholder:text-gray-400 border rounded-full px-5 py-3 focus:outline-none focus:ring-2 transition shadow-sm"
                    style={{ 
                        backgroundColor: '#fbf7f4', 
                        borderColor: '#5691f8',
                        '--tw-ring-color': '#a6e115' // Anillo de foco personalizado
                    }}
                />
                
                <button 
                    type="submit" 
                    disabled={!input.trim()}
                    className="text-white p-3 rounded-full shadow-lg transition transform hover:scale-105 active:scale-95 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                    style={{ backgroundColor: '#2a1a73' }}
                >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="22" y1="2" x2="11" y2="13"></line>
                        <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                    </svg>
                </button>
            </form>
        </div>
    );
};

export default ChatGlobal;