import React, { useState, useEffect } from 'react';
// import { Link } from 'react-router-dom'; // Ya no lo necesitas aquí porque el Button lo maneja internamente
import { Hand, Smile, MessageCircle, BookOpen, Star, Zap, Heart, Users, Camera, Trophy, Smartphone, ArrowRight, Globe } from 'lucide-react';

// --- IMPORTACIÓN DEL COMPONENTE REUTILIZABLE ---
import Button from '../components/button'; // <--- VERIFICA ESTA RUTA

// --- IMPORTACIÓN DE IMÁGENES ---
import signita from '../assets/signita/ARGENTINA.svg';
import logoImg from '../assets/logos/LOGO.svg'; 
import imgadul from '../assets/img/adultose.jpeg'; 
import imnj from '../assets/img/ninos.jpeg';

const HomePage = () => {
  // LÓGICA DE USUARIO
  const [userName, setUserName] = useState("Visitante");

  useEffect(() => {
    const storedUser = localStorage.getItem('chatUser');
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        const name = parsedUser.username.charAt(0).toUpperCase() + parsedUser.username.slice(1);
        setUserName(name);
      } catch (e) {
        console.error("Error leyendo usuario", e);
      }
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#f4fde7] font-sans text-slate-700">
      
      {/* --- SECCIÓN 1: HERO PERSONALIZADO --- */}
      <section className="relative pt-20 pb-20 overflow-hidden text-center container mx-auto px-4">
        <div className="absolute top-10 left-10 text-lime-200 opacity-50 rotate-[-15deg] hidden md:block">
           <Hand size={80} />
        </div>
        <div className="absolute bottom-10 right-10 text-lime-200 opacity-50 rotate-[15deg] hidden md:block">
          <Hand size={80} />
        </div>

        <div className="relative z-10 flex flex-col items-center max-w-4xl mx-auto">
          
          {/* --- LOGO PRINCIPAL --- */}
          <div className="mb-8">
             <img 
               src={logoImg} 
               alt="Logo Signy" 
               className="w-32 h-auto mx-auto object-contain drop-shadow-xl hover:scale-110 transition-transform duration-300" 
             />
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold text-indigo-950 mb-4 tracking-tight">
            Bienvenida a <span className="text-lime-500">Signy</span>, {userName}
          </h1>

          <h2 className="text-lg md:text-2xl text-indigo-600 font-medium mb-8">
            La plataforma innovadora que revoluciona el aprendizaje de LSA
          </h2>

          {/* --- BOTONES CON EL NUEVO COMPONENTE --- */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center w-full mb-12">
            
            <Button to="/lessons" variant="primary">
              <Smile size={20} /> Comenzar a Aprender
            </Button>

            <Button to="/chat" variant="secondary">
              <MessageCircle size={20} /> Ir al Chat
            </Button>

          </div>
        </div>
      </section>

      {/* --- SECCIÓN 2: LA MASCOTA --- */}
      <section className="container mx-auto px-4 py-12 border-t border-lime-200/50">
        <div className="flex flex-col md:flex-row items-center gap-10">
          
          {/* Mascota con IMAGEN */}
          <div className="w-full md:w-1/3 flex justify-center">
            <div className="relative group">
                 <img 
                    src={signita} 
                    alt="Signita Mascota" 
                    className="w-full h-full object-cover" 
                 />
            </div>
          </div>

          {/* Texto Intro Mascota */}
          <div className="w-full md:w-2/3 space-y-6">
            <h2 className="text-3xl font-bold text-slate-800">
              Conocé a <span className="text-lime-500">Signita</span>
            </h2>
            <h3 className="text-xl font-semibold text-indigo-600">
              ¡Tu compañera de aventuras!
            </h3>
            <p className="text-lg leading-relaxed text-slate-600">
              <span className="font-bold text-lime-600">Signita</span> es el personaje oficial de Signy, una mascota amigable que te acompañará en cada paso de tu viaje. Con su energía contagiosa, hace que cada lección sea divertida.
            </p>
            
            <div className="flex flex-wrap gap-4 mt-4">
              <Badge icon={<Smile size={20} className="text-lime-600"/>} text="Amigable" />
              <Badge icon={<BookOpen size={20} className="text-indigo-600"/>} text="Didáctica" />
              <Badge icon={<Star size={20} className="text-yellow-500"/>} text="Motivadora" />
            </div>
          </div>
        </div>
      </section>

      {/* --- SECCIÓN 3: QUÉ ES SIGNY --- */}
      <section className="container mx-auto px-4 py-16">
        <div className="bg-white rounded-[40px] p-8 md:p-12 shadow-xl border border-white/50">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            
            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-2">
                  <div className="text-4xl text-indigo-600"></div>
                  <h2 className="text-3xl font-bold text-indigo-900">¿Qué es Signy?</h2>
              </div>
              
              <p className="text-slate-600 text-lg leading-relaxed">
                Nuestra misión es hacer la <span className="font-bold text-indigo-600">Lengua de Señas Argentina (LSA)</span> accesible para todos usando tecnología de vanguardia.
              </p>
              <p className="text-slate-600">
                Combina IA, reconocimiento por cámara y gamificación. <strong>Diseñada para todas las edades</strong>.
              </p>

              <div className="flex flex-wrap gap-3 mt-6">
                 <BadgeBtn text="Innovación" icon={<Zap size={16}/>} color="bg-lime-100 text-lime-800" />
                 <BadgeBtn text="Inclusión" icon={<Heart size={16}/>} color="bg-indigo-100 text-indigo-800" />
                 <BadgeBtn text="Todas las edades" icon={<Users size={16}/>} color="bg-slate-100 text-slate-800" />
              </div>
            </div>

            <div className="flex flex-col gap-4 bg-indigo-50/50 p-6 rounded-3xl border border-indigo-100">
              <StatCard icon={<Heart className="text-lime-500" />} number="10,000+" label="Usuarios activos" />
              <StatCard icon={<BookOpen className="text-indigo-500" />} number="50+" label="Lecciones disponibles" />
              <StatCard icon={<Star className="text-blue-400" />} number="4.8/5" label="Valoración promedio" />
            </div>
          </div>
        </div>
      </section>

      {/* --- SECCIÓN 4: SIGNY ES PARA TODOS --- */}
      <section className="container mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-center text-indigo-900 mb-2">
           <span className="text-lime-500">Signy</span> es para todos
        </h2>
        <p className="text-center text-slate-600 mb-10 max-w-2xl mx-auto">
          Desde niños hasta adultos mayores, Signy adapta la experiencia para cada edad.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
           <AgeCard color="bg-lime-100" icon="👶" title="Niños (6-12)" sub="Aprende jugando" />
           <AgeCard color="bg-yellow-100" icon="👦" title="Adolescentes" sub="Desafíos y logros" />
           <AgeCard color="bg-orange-100" icon="👨" title="Adultos" sub="Práctica flexible" />
           <AgeCard color="bg-green-100" icon="👴" title="Adultos mayores" sub="Ritmo tranquilo" />
        </div>
      </section>

      {/* --- SECCIÓN 5: CARACTERÍSTICAS --- */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center text-indigo-900 mb-12">
          ¿Por qué elegir <span className="text-lime-500">Signy?</span>
        </h2>
        
        <div className="grid md:grid-cols-3 gap-6">
          <FeatureCard icon={<Camera size={32} className="text-lime-500"/>} title="Reconocimiento IA" desc="Practica señas en tiempo real con nuestra cámara inteligente." />
          <FeatureCard icon={<MessageCircle size={32} className="text-indigo-500"/>} title="Traductor" desc="Traduce texto a señas y viceversa al instante." />
          <FeatureCard icon={<BookOpen size={32} className="text-blue-400"/>} title="Lecciones" desc="Aprende paso a paso con contenido estructurado." />
          <FeatureCard icon={<Zap size={32} className="text-yellow-500"/>} title="Gamificación" desc="Mantén tu motivación con rachas, vidas y logros." />
          <FeatureCard icon={<Trophy size={32} className="text-purple-500"/>} title="Progreso" desc="Visualiza tu avance en tu camino de aprendizaje." />
          <FeatureCard icon={<Smartphone size={32} className="text-teal-500"/>} title="Multiplataforma" desc="Aprende donde quieras: móvil, tablet o PC." />
        </div>
      </section>

      {/* --- SECCIÓN 6: CÓMO FUNCIONA --- */}
      <section className="container mx-auto px-4 py-16 bg-lime-100/50 rounded-3xl mb-16">
         <h2 className="text-3xl font-bold text-center text-indigo-900 mb-2">
           ¿Cómo funciona?
         </h2>
         <p className="text-center mb-12 text-slate-600">Tres simples pasos para comenzar.</p>

         <div className="grid md:grid-cols-3 gap-8 text-center">
            <StepCard number="1" title="Elige tu lección" desc="Selecciona desde nivel principiante hasta avanzado." color="bg-lime-400 text-lime-900" />
            <StepCard number="2" title="Practica con cámara" desc="Recibe retroalimentación instantánea de la IA." color="bg-indigo-500 text-white" />
            <StepCard number="3" title="Avanza y domina" desc="Gana logros y conviértete en experto." color="bg-blue-300 text-blue-900" />
         </div>
      </section>

      {/* --- SECCIÓN 7: VISIÓN --- */}
      <section className="container mx-auto px-4 mb-16">
        <h2 className="text-3xl font-bold text-center text-indigo-900 mb-10">Nuestra Visión</h2>
        <div className="grid md:grid-cols-3 gap-6">
           <VisionCard icon={<Heart size={24} />} title="Inclusión" desc="Construyendo puentes entre personas sordas y oyentes." color="border-blue-400 bg-blue-50 icon-blue" />
           <VisionCard icon={<Zap size={24} />} title="Innovación" desc="Tecnología de vanguardia al servicio de la accesibilidad." color="border-indigo-400 bg-indigo-50 icon-indigo" />
           <VisionCard icon={<Globe size={24} />} title="Comunidad" desc="Miles de usuarios unidos por comunicar sin límites." color="border-blue-400 bg-blue-50 icon-blue" />
        </div>
      </section>

      {/* --- CTA FINAL --- */}
      <section className="container mx-auto px-4 pb-20">
        <div className="bg-white rounded-3xl p-10 text-center shadow-lg border border-slate-100">
           <div className="mb-4 text-5xl"></div>
           <h2 className="text-3xl font-bold text-indigo-900 mb-4">
             ¿Lista para comenzar tu viaje?
           </h2>
           <p className="text-slate-600 mb-8 max-w-xl mx-auto">
             Únete a más de 10,000 personas que ya están rompiendo barreras.
           </p>
           
           <div className="flex flex-col sm:flex-row justify-center gap-4">
            
            {/* BOTÓN CTA CON EL NUEVO COMPONENTE */}
            <Button to="/lessons" variant="primary">
               Explorar Lecciones <ArrowRight size={20} />
            </Button>
            
           </div>
        </div>
      </section>

    </div>
  );
};

// --- COMPONENTES AUXILIARES ---

const Badge = ({ icon, text }) => (
  <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg border border-slate-200 shadow-sm font-bold text-slate-700">
    {icon} <span>{text}</span>
  </div>
);

const BadgeBtn = ({ icon, text, color }) => (
  <span className={`px-3 py-1 rounded-full text-sm font-bold flex items-center gap-2 ${color}`}>
    {icon} {text}
  </span>
);

const StatCard = ({ icon, number, label }) => (
  <div className="bg-white p-4 rounded-xl shadow-sm flex items-center gap-4 border border-slate-100">
    <div className="p-3 bg-slate-50 rounded-full">{icon}</div>
    <div>
      <h4 className="text-xl font-bold text-indigo-900">{number}</h4>
      <p className="text-sm text-slate-500">{label}</p>
    </div>
  </div>
);

// PhotoCard no estaba siendo usado en el render principal, pero lo dejé por si acaso
const PhotoCard = ({ title, desc, imgUrl }) => (
  <div className="bg-white rounded-2xl overflow-hidden shadow-md border border-slate-100 group hover:shadow-xl transition duration-300">
    <div className="h-48 overflow-hidden">
      <img src={imgUrl} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
    </div>
    <div className="p-6">
      <h3 className="text-xl font-bold text-indigo-900 mb-2">{title}</h3>
      <p className="text-slate-600 text-sm leading-relaxed">{desc}</p>
    </div>
  </div>
);

const AgeCard = ({ color, icon, title, sub }) => (
  <div className={`${color} p-6 rounded-2xl text-center transition hover:-translate-y-1 duration-300`}>
    <div className="text-4xl mb-3">{icon}</div>
    <h4 className="font-bold text-slate-800 text-sm">{title}</h4>
    <p className="text-xs text-slate-600 mt-1">{sub}</p>
  </div>
);

const FeatureCard = ({ icon, title, desc }) => (
  <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 text-center hover:shadow-md transition group">
    <div className="bg-slate-50 w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition">
      {icon}
    </div>
    <h3 className="font-bold text-slate-800 mb-2">{title}</h3>
    <p className="text-sm text-slate-500 leading-relaxed">{desc}</p>
  </div>
);

const StepCard = ({ number, title, desc, color }) => (
  <div className="flex flex-col items-center z-10">
    <div className={`w-16 h-16 ${color} rounded-full flex items-center justify-center text-2xl font-bold mb-4 shadow-lg`}>
      {number}
    </div>
    <h3 className="font-bold text-lg mb-2">{title}</h3>
    <p className="text-sm text-slate-600 px-4">{desc}</p>
  </div>
);

const VisionCard = ({ icon, title, desc, color }) => (
  <div className={`border-2 p-6 rounded-2xl text-center ${color}`}>
    <div className="w-12 h-12 mx-auto rounded-full bg-white flex items-center justify-center mb-3 shadow-sm text-slate-700">
      {icon} 
    </div>
    <h3 className="font-bold text-lg mb-2">{title}</h3>
    <p className="text-sm text-slate-600">{desc}</p>
  </div>
);

export default HomePage;