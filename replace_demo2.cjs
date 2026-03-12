const fs = require('fs');

const appPath = 'src/App.tsx';
let content = fs.readFileSync(appPath, 'utf8');

const startMarker = 'const InteractiveDemo = () => {';
const endMarker = 'const Metrics = () => {';

const startIndex = content.indexOf(startMarker);
const endIndex = content.indexOf(endMarker);

if (startIndex === -1 || endIndex === -1) {
  console.error('Markers not found');
  process.exit(1);
}

// Also add imports if they don't exist
const importMatch = content.match(/import \{([^}]+)\} from 'lucide-react';/);
if (importMatch) {
  let imports = importMatch[1];
  const newIcons = ['Mic', 'Languages', 'BrainCircuit', 'Play', 'Volume2', 'MessageSquare', 'UserCircle2'];
  newIcons.forEach(icon => {
    if (!imports.includes(icon)) {
      imports += `, ${icon}`;
    }
  });
  content = content.replace(importMatch[0], `import {${imports}} from 'lucide-react';`);
}

const newDemo = `const InteractiveDemo = () => {
  const [step, setStep] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const [activeTab, setActiveTab] = useState<'inbox' | 'buildings' | 'team'>('inbox');
  const [scenario, setScenario] = useState<'incidencia' | 'mando' | 'fuga' | 'idioma' | 'audio' | null>(null);
  const [completedScenarios, setCompletedScenarios] = useState<('incidencia' | 'mando' | 'fuga' | 'idioma' | 'audio')[]>([]);

  const handleScenarioSelect = (type: 'incidencia' | 'mando' | 'fuga' | 'idioma' | 'audio') => {
    setScenario(type);
    setStep(1);
    setIsTyping(true);
    setTimeout(() => setIsTyping(false), 1500);
  };

  const handleAction = () => {
    setStep(2);
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      setStep(3);
      if (scenario && !completedScenarios.includes(scenario)) {
        setCompletedScenarios(prev => [...prev, scenario]);
      }
    }, 2000);
  };

  const handleAdminAction = () => {
    setStep(4);
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
    }, 2000);
  };

  const resetDemo = () => {
    setStep(0);
    setScenario(null);
    setIsTyping(false);
    setActiveTab('inbox');
  };

  const fullReset = () => {
    setStep(0);
    setScenario(null);
    setIsTyping(false);
    setActiveTab('inbox');
    setCompletedScenarios([]);
  };

  const getUserMessage = () => {
    switch(scenario) {
      case 'incidencia': return 'La puerta del garaje no abre';
      case 'mando': return 'Quiero comprar un mando nuevo';
      case 'fuga': return '¡Hay una fuga de agua enorme en el portal!';
      case 'idioma': return 'Hi, the garage door is broken and I can\\'t get my car out.';
      case 'audio': return (
        <div className="flex items-center gap-2 w-48">
          <div className="w-6 h-6 rounded-full bg-indigo-500 flex items-center justify-center shrink-0">
            <Play className="w-3 h-3 text-white ml-0.5" />
          </div>
          <div className="flex-1 h-1 bg-indigo-400/30 rounded-full overflow-hidden">
            <div className="w-1/3 h-full bg-indigo-200 rounded-full" />
          </div>
          <span className="text-[10px] opacity-80">0:12</span>
        </div>
      );
      default: return '';
    }
  };

  const getBotReply1 = () => {
    switch(scenario) {
      case 'incidencia': return 'Hola Juan, veo que ayer también reportaste problemas con esta puerta. Para agilizar, ¿sigue siendo el mismo error?';
      case 'mando': return 'Perfecto. Veo que perteneces a la Comunidad Los Olivos. El coste del mando es de 35€. ¿Confirmas el pedido?';
      case 'fuga': return '🚨 Entendido. Esto es una urgencia. He activado el protocolo de emergencia y el fontanero de guardia está en camino. ¿Puedes cerrar la llave de paso general?';
      case 'idioma': return 'I understand. To help the technician, could you attach a photo of the door?';
      case 'audio': return 'Siento mucho la espera y la frustración. He escalado tu incidencia con prioridad alta. ¿Puedes enviarme una foto del error que da la puerta?';
      default: return '';
    }
  };

  const getBotReply2 = () => {
    switch(scenario) {
      case 'incidencia': return 'He reabierto la incidencia #1042 con prioridad alta. El técnico ya está avisado.';
      case 'mando': return 'Pedido confirmado. Hemos generado una alerta para el administrador. Recibirás el mando en 24-48h.';
      case 'fuga': return '¡Gracias! El fontanero (Ana G.) llegará en 15 min. Incidencia #1044.';
      case 'idioma': return 'Thank you! The technician has been notified. Ticket #1045.';
      case 'audio': return 'Gracias. El técnico ha recibido la alerta urgente y la foto. Ticket #1046.';
      default: return '';
    }
  };

  const getBotReply3 = () => {
    switch(scenario) {
      case 'incidencia': return '🔔 Actualización: El técnico Carlos M. ha sido asignado a tu incidencia y está en camino. Tiempo estimado: 45 min.';
      case 'mando': return '🔔 Actualización: Tu mando ha sido preparado para envío. Lo recibirás mañana por la mañana.';
      case 'fuga': return '🔔 Actualización: El fontanero de guardia confirma recepción y está a 5 minutos de tu ubicación.';
      case 'idioma': return '🔔 Update: Technician Carlos M. has been assigned and is on his way. ETA: 45 min.';
      case 'audio': return '🔔 Actualización: El técnico Carlos M. ha sido asignado con prioridad alta y está en camino.';
      default: return '';
    }
  };

  const getActionButtons = () => {
    switch(scenario) {
      case 'incidencia': return (
        <button onClick={handleAction} className="bg-indigo-600 text-white text-xs py-2 px-4 rounded-full text-center hover:bg-indigo-700 transition-colors">
          Sí, el mismo error
        </button>
      );
      case 'mando': return (
        <div className="flex flex-col gap-2 w-full">
          <div className="bg-white border border-zinc-200 rounded-xl p-3 mb-1 shadow-sm">
            <div className="flex justify-between items-center mb-2">
              <span className="font-medium text-zinc-900">Total a pagar</span>
              <span className="font-bold text-indigo-600">35,00 €</span>
            </div>
            <button onClick={handleAction} className="w-full bg-indigo-600 text-white text-xs py-2 rounded-lg text-center hover:bg-indigo-700 transition-colors font-medium">
              Pagar con Tarjeta / Bizum
            </button>
          </div>
          <button onClick={resetDemo} className="bg-zinc-100 text-zinc-600 text-xs py-2 px-4 rounded-full text-center hover:bg-zinc-200 transition-colors">
            Cancelar
          </button>
        </div>
      );
      case 'fuga': return (
        <button onClick={handleAction} className="bg-red-600 text-white text-xs py-2 px-4 rounded-full text-center hover:bg-red-700 transition-colors">
          Sí, llave cerrada
        </button>
      );
      case 'idioma': return (
        <button onClick={handleAction} className="bg-zinc-100 border border-zinc-300 text-zinc-900 text-xs py-3 px-4 rounded-xl flex items-center justify-center gap-2 hover:bg-zinc-200 transition-colors">
          <Camera className="w-4 h-4" /> Take photo
        </button>
      );
      case 'audio': return (
        <button onClick={handleAction} className="bg-zinc-100 border border-zinc-300 text-zinc-900 text-xs py-3 px-4 rounded-xl flex items-center justify-center gap-2 hover:bg-zinc-200 transition-colors">
          <Camera className="w-4 h-4" /> Tomar foto
        </button>
      );
      default: return null;
    }
  };

  const getUserReply2 = () => {
    switch(scenario) {
      case 'incidencia': return 'Sí, el mismo error';
      case 'mando': return 'Pago completado ✅';
      case 'fuga': return 'Sí, llave cerrada';
      case 'idioma': return (
        <div className="w-32 h-24 bg-zinc-100 rounded-lg flex items-center justify-center border border-zinc-200">
          <ImageIcon className="w-6 h-6 text-zinc-400" />
        </div>
      );
      case 'audio': return (
        <div className="w-32 h-24 bg-zinc-100 rounded-lg flex items-center justify-center border border-zinc-200">
          <ImageIcon className="w-6 h-6 text-zinc-400" />
        </div>
      );
      default: return '';
    }
  };

  return (
    <section className="py-24 bg-zinc-50 relative overflow-hidden border-t border-zinc-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16 md:text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-semibold mb-6">Pruébalo tú mismo</h2>
          <p className="text-zinc-500 text-lg">Interactúa con el asistente como lo haría un vecino y mira cómo la incidencia llega estructurada al panel del instalador en tiempo real.</p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-center">
          {/* Mobile Chatbot View */}
          <div className="lg:col-span-4 flex justify-center">
            <div className="w-[300px] h-[600px] bg-zinc-900 border-[8px] border-zinc-800 rounded-[2.5rem] relative overflow-hidden shadow-2xl flex flex-col">
              {/* Notch */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-zinc-100 rounded-b-xl z-20" />
              
              {/* Chat Header */}
              <div className="bg-white pt-10 pb-4 px-4 border-b border-zinc-200 flex items-center gap-3 relative z-10">
                <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center">
                  <Bot className="w-5 h-5 text-zinc-900" />
                </div>
                <div>
                  <div className="text-sm font-medium text-zinc-900">Asistente Umbral</div>
                  <div className="text-[10px] text-emerald-400 flex items-center gap-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> En línea
                  </div>
                </div>
              </div>

              {/* Chat Body */}
              <div className="flex-1 p-4 overflow-y-auto flex flex-col gap-4 bg-white">
                <div className="flex gap-2">
                  <div className="w-6 h-6 rounded-full bg-indigo-600 flex-shrink-0 flex items-center justify-center mt-1">
                    <Bot className="w-3 h-3 text-zinc-900" />
                  </div>
                  <div className="bg-zinc-100 rounded-2xl rounded-tl-none p-3 text-xs text-zinc-800 max-w-[85%]">
                    Hola, soy el asistente de tu comunidad. ¿Qué problema tienes con el acceso?
                  </div>
                </div>

                {step === 0 && !isTyping && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col gap-2 pl-8">
                    <button onClick={() => handleScenarioSelect('incidencia')} className="bg-indigo-600/10 border border-indigo-500/20 text-indigo-700 text-xs py-2 px-4 rounded-full text-left hover:bg-indigo-600/20 transition-colors flex items-center gap-2">
                      <BrainCircuit className="w-3 h-3" /> Memoria y Contexto
                    </button>
                    <button onClick={() => handleScenarioSelect('fuga')} className="bg-red-50 border border-red-200 text-red-700 text-xs py-2 px-4 rounded-full text-left hover:bg-red-100 transition-colors flex items-center gap-2">
                      <AlertTriangle className="w-3 h-3" /> Urgencia (Fuga)
                    </button>
                    <button onClick={() => handleScenarioSelect('idioma')} className="bg-blue-50 border border-blue-200 text-blue-700 text-xs py-2 px-4 rounded-full text-left hover:bg-blue-100 transition-colors flex items-center gap-2">
                      <Languages className="w-3 h-3" /> Traducción (Inglés)
                    </button>
                    <button onClick={() => handleScenarioSelect('audio')} className="bg-orange-50 border border-orange-200 text-orange-700 text-xs py-2 px-4 rounded-full text-left hover:bg-orange-100 transition-colors flex items-center gap-2">
                      <Mic className="w-3 h-3" /> Nota de voz (Sentimiento)
                    </button>
                    <button onClick={() => handleScenarioSelect('mando')} className="bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs py-2 px-4 rounded-full text-left hover:bg-emerald-100 transition-colors flex items-center gap-2">
                      <CheckCircle2 className="w-3 h-3" /> Pago en Chat
                    </button>
                  </motion.div>
                )}

                {step >= 1 && (
                  <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="self-end bg-indigo-600 rounded-2xl rounded-tr-none p-3 text-xs text-white max-w-[85%]">
                    {getUserMessage()}
                  </motion.div>
                )}

                {step >= 1 && (
                  <div className="flex gap-2">
                    <div className="w-6 h-6 rounded-full bg-indigo-600 flex-shrink-0 flex items-center justify-center mt-1">
                      <Bot className="w-3 h-3 text-zinc-900" />
                    </div>
                    <div className="bg-zinc-100 rounded-2xl rounded-tl-none p-3 text-xs text-zinc-800 max-w-[85%]">
                      {isTyping && step === 1 ? (
                        <Loader2 className="w-4 h-4 animate-spin text-zinc-500" />
                      ) : (
                        getBotReply1()
                      )}
                    </div>
                  </div>
                )}

                {step === 1 && !isTyping && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col gap-2 pl-8">
                    {getActionButtons()}
                  </motion.div>
                )}

                {step >= 2 && (
                  <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="self-end bg-indigo-600 rounded-2xl rounded-tr-none p-3 text-xs text-white max-w-[85%]">
                    {getUserReply2()}
                  </motion.div>
                )}

                {step >= 2 && (
                  <div className="flex gap-2">
                    <div className="w-6 h-6 rounded-full bg-indigo-600 flex-shrink-0 flex items-center justify-center mt-1">
                      <Bot className="w-3 h-3 text-zinc-900" />
                    </div>
                    <div className="bg-zinc-100 rounded-2xl rounded-tl-none p-3 text-xs text-zinc-800 max-w-[85%]">
                      {isTyping && step === 2 ? (
                        <Loader2 className="w-4 h-4 animate-spin text-zinc-500" />
                      ) : (
                        getBotReply2()
                      )}
                    </div>
                  </div>
                )}

                {step >= 4 && (
                  <div className="flex gap-2">
                    <div className="w-6 h-6 rounded-full bg-indigo-600 flex-shrink-0 flex items-center justify-center mt-1">
                      <Bot className="w-3 h-3 text-zinc-900" />
                    </div>
                    <div className="bg-zinc-100 rounded-2xl rounded-tl-none p-3 text-xs text-zinc-800 max-w-[85%]">
                      {isTyping && step === 4 ? (
                        <Loader2 className="w-4 h-4 animate-spin text-zinc-500" />
                      ) : (
                        getBotReply3()
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Chat Input */}
              <div className="bg-white p-3 border-t border-zinc-200 flex gap-2 items-center">
                <div className="flex-1 bg-zinc-900 border border-zinc-200 rounded-full h-8 px-3 flex items-center text-[10px] text-zinc-400">
                  Escribe un mensaje...
                </div>
                <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center">
                  <Send className="w-3 h-3 text-white ml-0.5" />
                </div>
              </div>
            </div>
          </div>

          {/* Desktop Dashboard View */}
          <div className="lg:col-span-8">
            <div className="w-full h-[600px] bg-white border border-zinc-200 rounded-2xl shadow-2xl flex flex-col overflow-hidden relative">
              
              {/* Dashboard Header */}
              <div className="h-14 border-b border-zinc-200 flex items-center px-6 gap-4 bg-zinc-50">
                <div className="font-semibold text-zinc-900 flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-indigo-500" /> Umbral
                </div>
                <div className="flex-1 flex justify-center">
                  <div className="w-96 h-8 bg-zinc-50 border border-zinc-200 rounded-md flex items-center px-3 gap-2 text-zinc-400">
                    <Search className="w-4 h-4" /> <span className="text-xs">Buscar incidencia, comunidad...</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {(completedScenarios.length > 0 || step > 0) && (
                    <>
                      <button onClick={resetDemo} className="text-xs font-medium text-indigo-600 hover:text-indigo-700 bg-indigo-50 hover:bg-indigo-100 px-3 py-1.5 rounded-md transition-colors">
                        Nueva simulación
                      </button>
                      <button onClick={fullReset} className="text-xs font-medium text-zinc-500 hover:text-zinc-700 bg-zinc-100 hover:bg-zinc-200 px-3 py-1.5 rounded-md transition-colors">
                        Limpiar todo
                      </button>
                    </>
                  )}
                  <div className="w-8 h-8 rounded-full bg-indigo-500/20 border border-indigo-500/50 flex items-center justify-center text-indigo-300 text-xs font-medium ml-2">
                    JD
                  </div>
                </div>
              </div>

              {/* Dashboard Body */}
              <div className="flex-1 flex overflow-hidden">
                {/* Sidebar */}
                <div className="w-48 border-r border-zinc-200 bg-zinc-50 p-4 flex flex-col gap-2">
                  <button 
                    onClick={() => setActiveTab('inbox')}
                    className={\`px-3 py-2 rounded-lg flex items-center gap-3 text-sm font-medium transition-colors w-full text-left \${activeTab === 'inbox' ? 'bg-indigo-50 text-indigo-600' : 'text-zinc-500 hover:bg-zinc-100 hover:text-zinc-800'}\`}
                  >
                    <Inbox className="w-4 h-4" /> Bandeja
                  </button>
                  <button 
                    onClick={() => setActiveTab('buildings')}
                    className={\`px-3 py-2 rounded-lg flex items-center gap-3 text-sm font-medium transition-colors w-full text-left \${activeTab === 'buildings' ? 'bg-indigo-50 text-indigo-600' : 'text-zinc-500 hover:bg-zinc-100 hover:text-zinc-800'}\`}
                  >
                    <Building2 className="w-4 h-4" /> Edificios
                  </button>
                  <button 
                    onClick={() => setActiveTab('team')}
                    className={\`px-3 py-2 rounded-lg flex items-center gap-3 text-sm font-medium transition-colors w-full text-left \${activeTab === 'team' ? 'bg-indigo-50 text-indigo-600' : 'text-zinc-500 hover:bg-zinc-100 hover:text-zinc-800'}\`}
                  >
                    <Wrench className="w-4 h-4" /> Equipo
                  </button>
                </div>

                {/* Main Content Area */}
                {activeTab === 'inbox' && (
                  <>
                    {/* Ticket List */}
                    <div className="w-72 border-r border-zinc-200 bg-white flex flex-col">
                      <div className="p-4 border-b border-zinc-200 font-medium text-zinc-800 text-sm flex justify-between items-center bg-zinc-50/50">
                        Incidencias activas
                        <span className="bg-zinc-200 text-zinc-600 text-xs px-2 py-0.5 rounded-full">
                          {1 + (step >= 3 ? 1 : 0) + completedScenarios.length}
                        </span>
                      </div>
                      <div className="flex-1 overflow-y-auto">
                        
                        {step >= 3 && (
                          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="p-4 border-b border-zinc-100 cursor-pointer bg-indigo-50/50 relative">
                            <div className="absolute left-0 top-0 bottom-0 w-1 bg-indigo-500" />
                            <div className="flex justify-between items-start mb-2">
                              {scenario === 'fuga' ? (
                                <span className="text-[10px] font-medium text-red-600 bg-red-50 px-2 py-0.5 rounded border border-red-100">URGENCIA</span>
                              ) : scenario === 'mando' ? (
                                <span className="text-[10px] font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100">PEDIDO</span>
                              ) : (
                                <span className="text-[10px] font-medium text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100">NUEVO</span>
                              )}
                              <span className="text-[10px] text-zinc-400">Ahora</span>
                            </div>
                            <div className="font-medium text-zinc-900 mb-1 text-sm">
                              {scenario === 'incidencia' ? 'Puerta garaje no abre' : 
                               scenario === 'mando' ? 'Nuevo mando solicitado' : 
                               scenario === 'fuga' ? 'Fuga de agua masiva' : 
                               scenario === 'idioma' ? 'Puerta garaje rota (EN)' :
                               'Queja por puerta bloqueada'}
                            </div>
                            <div className="text-xs text-zinc-500 flex items-center gap-1">
                              <MapPin className="w-3 h-3" /> Comunidad Los Olivos
                            </div>
                          </motion.div>
                        )}

                        <AnimatePresence>
                          {completedScenarios.map((scen, idx) => (
                            <motion.div key={idx} initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="p-4 border-b border-zinc-100 cursor-pointer bg-zinc-50 relative opacity-60 hover:opacity-100 transition-opacity">
                              <div className="flex justify-between items-start mb-2">
                                {scen === 'fuga' ? (
                                  <span className="text-[10px] font-medium text-red-600 bg-red-50 px-2 py-0.5 rounded border border-red-100">URGENCIA</span>
                                ) : scen === 'mando' ? (
                                  <span className="text-[10px] font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100">PEDIDO</span>
                                ) : (
                                  <span className="text-[10px] font-medium text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100">NUEVO</span>
                                )}
                                <span className="text-[10px] text-zinc-400">Hace unos min</span>
                              </div>
                              <div className="font-medium text-zinc-900 mb-1 text-sm">
                                {scen === 'incidencia' ? 'Puerta garaje no abre' : 
                                 scen === 'mando' ? 'Nuevo mando solicitado' : 
                                 scen === 'fuga' ? 'Fuga de agua masiva' : 
                                 scen === 'idioma' ? 'Puerta garaje rota (EN)' :
                                 'Queja por puerta bloqueada'}
                              </div>
                              <div className="text-xs text-zinc-500 flex items-center gap-1">
                                <MapPin className="w-3 h-3" /> Comunidad Los Olivos
                              </div>
                            </motion.div>
                          ))}
                        </AnimatePresence>

                        <div className={\`p-4 border-b border-zinc-100 cursor-pointer \${step < 3 ? 'bg-zinc-50 relative' : 'opacity-60 hover:opacity-100'}\`}>
                          {step < 3 && <div className="absolute left-0 top-0 bottom-0 w-1 bg-zinc-400" />}
                          <div className="flex justify-between items-start mb-2">
                            <span className="text-[10px] font-medium text-yellow-600 bg-yellow-50 px-2 py-0.5 rounded">Revisión</span>
                            <span className="text-[10px] text-zinc-400">Hace 2h</span>
                          </div>
                          <div className="font-medium text-zinc-800 mb-1 text-sm">Mando no responde</div>
                          <div className="text-xs text-zinc-500 flex items-center gap-1">
                            <MapPin className="w-3 h-3" /> Edificio Norte 24
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Ticket Detail */}
                    <div className="flex-1 bg-zinc-50 p-6 flex flex-col gap-6 overflow-y-auto relative">
                      {step >= 3 ? (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col gap-6">
                          <div>
                            <div className="flex items-center gap-3 mb-2">
                              <h2 className="text-xl font-semibold text-zinc-900">
                                {scenario === 'incidencia' ? 'Puerta garaje no abre' : 
                                 scenario === 'mando' ? 'Pedido de Mando Nuevo' : 
                                 scenario === 'fuga' ? 'Fuga de agua masiva en portal' : 
                                 scenario === 'idioma' ? 'Puerta garaje rota (Garage door broken)' :
                                 'Queja por puerta bloqueada'}
                              </h2>
                              <span className={\`text-xs font-medium px-2 py-1 rounded-md \${
                                scenario === 'fuga' ? 'bg-red-100 text-red-700' :
                                scenario === 'mando' ? 'bg-emerald-100 text-emerald-700' :
                                'bg-zinc-200 text-zinc-500'
                              }\`}>
                                #{scenario === 'mando' ? 'P-8821' : '1042'}
                              </span>
                            </div>
                            <div className="text-sm text-zinc-500 flex items-center gap-2">
                              <MapPin className="w-4 h-4" /> Comunidad Los Olivos, C/ Mayor 12
                            </div>
                          </div>

                          {scenario === 'mando' ? (
                            <div className="bg-white border border-zinc-200 rounded-xl p-5 shadow-sm">
                              <h3 className="text-sm font-semibold text-zinc-900 mb-4">Detalles del pedido</h3>
                              <div className="space-y-3">
                                <div className="flex justify-between text-sm">
                                  <span className="text-zinc-500">Producto</span>
                                  <span className="font-medium text-zinc-900">Mando Garaje Universal TX4</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                  <span className="text-zinc-500">Cantidad</span>
                                  <span className="font-medium text-zinc-900">1</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                  <span className="text-zinc-500">Precio</span>
                                  <span className="font-medium text-zinc-900">35,00 €</span>
                                </div>
                                <div className="pt-3 border-t border-zinc-100 flex justify-between text-sm">
                                  <span className="text-zinc-500">Estado del pago</span>
                                  <span className="font-medium text-emerald-600 flex items-center gap-1"><CheckCircle2 className="w-4 h-4" /> Pagado (Bizum)</span>
                                </div>
                              </div>
                            </div>
                          ) : (
                            <div className="grid grid-cols-2 gap-4">
                              <div className={\`border rounded-xl p-4 relative overflow-hidden \${
                                scenario === 'fuga' ? 'bg-red-50 border-red-100' :
                                scenario === 'idioma' ? 'bg-blue-50 border-blue-100' :
                                scenario === 'audio' ? 'bg-orange-50 border-orange-100' :
                                'bg-indigo-50 border-indigo-100'
                              }\`}>
                                <div className={\`absolute top-0 right-0 w-16 h-16 blur-xl opacity-50 \${
                                  scenario === 'fuga' ? 'bg-red-200' :
                                  scenario === 'idioma' ? 'bg-blue-200' :
                                  scenario === 'audio' ? 'bg-orange-200' :
                                  'bg-indigo-200'
                                }\`} />
                                <div className={\`text-xs mb-2 uppercase tracking-wider font-semibold flex items-center gap-2 \${
                                  scenario === 'fuga' ? 'text-red-600' :
                                  scenario === 'idioma' ? 'text-blue-600' :
                                  scenario === 'audio' ? 'text-orange-600' :
                                  'text-indigo-600'
                                }\`}>
                                  <Bot className="w-4 h-4" /> 
                                  {scenario === 'fuga' ? 'Alerta IA: Emergencia' :
                                   scenario === 'idioma' ? 'Traducción IA (EN -> ES)' :
                                   scenario === 'audio' ? 'Análisis de Sentimiento IA' :
                                   'Pre-Diagnóstico IA'}
                                </div>
                                <div className={\`text-sm leading-relaxed \${
                                  scenario === 'fuga' ? 'text-red-900' :
                                  scenario === 'idioma' ? 'text-blue-900' :
                                  scenario === 'audio' ? 'text-orange-900' :
                                  'text-indigo-900'
                                }\`}>
                                  {scenario === 'incidencia' ? 'El usuario ya reportó este problema hace 24h (Ticket #1021). Se ha reabierto el caso y escalado automáticamente.' :
                                   scenario === 'fuga' ? 'Detección de palabras clave de emergencia (fuga, enorme). Protocolo de actuación inmediata activado.' :
                                   scenario === 'idioma' ? 'El usuario indica que la puerta del garaje está rota y no puede sacar su coche. Traducción automática aplicada.' :
                                   'Transcripción: "Llevo 20 minutos esperando y la puerta no se abre, es indignante". Sentimiento: FRUSTRADO 😡. Se recomienda respuesta prioritaria.'}
                                </div>
                              </div>
                              <div className="bg-white border border-zinc-200 rounded-xl p-4">
                                <div className="text-xs text-zinc-400 mb-2 uppercase tracking-wider font-semibold">
                                  {scenario === 'audio' ? 'Audio Original' : 'Evidencia adjunta'}
                                </div>
                                {scenario === 'audio' ? (
                                  <div className="w-full h-24 bg-zinc-100 rounded-lg flex items-center justify-center border border-zinc-200 px-4">
                                    <div className="flex items-center gap-3 w-full">
                                      <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center shrink-0">
                                        <Play className="w-4 h-4 text-white ml-0.5" />
                                      </div>
                                      <div className="flex-1 h-2 bg-zinc-300 rounded-full overflow-hidden">
                                        <div className="w-1/3 h-full bg-indigo-600 rounded-full" />
                                      </div>
                                      <span className="text-xs text-zinc-500 font-medium">0:12</span>
                                    </div>
                                  </div>
                                ) : (
                                  <div className="w-full h-24 bg-zinc-100 rounded-lg flex items-center justify-center border border-zinc-200 overflow-hidden relative group">
                                    <ImageIcon className="w-8 h-8 text-zinc-300" />
                                    <div className="absolute inset-0 bg-zinc-900/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                                      <span className="text-xs text-white font-medium">Ver foto</span>
                                    </div>
                                  </div>
                                )}
                              </div>
                            </div>
                          )}

                          <div className="flex-1 border border-zinc-200 rounded-xl bg-white p-5 flex flex-col gap-5">
                            <div className="text-xs font-semibold text-zinc-500 uppercase tracking-wider border-b border-zinc-100 pb-3">Trazabilidad</div>
                            {step >= 4 && (
                              <div className="flex gap-4">
                                <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center shrink-0">
                                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                                </div>
                                <div>
                                  <div className="text-sm text-zinc-800 font-medium">
                                    {scenario === 'mando' ? 'Envío preparado' : 'Técnico asignado (Carlos M.)'}
                                  </div>
                                  <div className="text-xs text-zinc-400 mt-0.5">Ahora mismo</div>
                                </div>
                              </div>
                            )}
                            <div className="flex gap-4">
                              <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center shrink-0">
                                <Bot className="w-4 h-4 text-indigo-600" />
                              </div>
                              <div>
                                <div className="text-sm text-zinc-800 font-medium">
                                  {scenario === 'mando' ? 'Pedido registrado y pago verificado' : 'Incidencia capturada por Asistente IA'}
                                </div>
                                <div className="text-xs text-zinc-400 mt-0.5">{step >= 4 ? 'Hace unos min' : 'Ahora mismo'}</div>
                              </div>
                            </div>
                          </div>
                          
                          <div className="flex gap-3 mt-auto">
                            {step === 3 ? (
                              <button onClick={handleAdminAction} className={\`text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex-1 \${
                                scenario === 'mando' ? 'bg-emerald-600 hover:bg-emerald-700' :
                                scenario === 'fuga' ? 'bg-red-600 hover:bg-red-700' :
                                'bg-indigo-600 hover:bg-indigo-700'
                              }\`}>
                                {scenario === 'mando' ? 'Preparar Envío' : 'Asignar Técnico'}
                              </button>
                            ) : (
                              <button disabled className="bg-emerald-50 text-emerald-600 border border-emerald-200 px-4 py-2 rounded-lg text-sm font-medium flex-1 flex items-center justify-center gap-2">
                                <CheckCircle2 className="w-4 h-4" /> {scenario === 'mando' ? 'Envío Preparado' : 'Técnico Asignado'}
                              </button>
                            )}
                            {scenario !== 'mando' && (
                              <button className="bg-zinc-100 text-zinc-900 px-4 py-2 rounded-lg text-sm font-medium hover:bg-zinc-200 transition-colors border border-zinc-200">
                                Descartar
                              </button>
                            )}
                          </div>
                        </motion.div>
                      ) : (
                        <div className="flex flex-col items-center justify-center h-full text-zinc-400 gap-4 opacity-50">
                          <Inbox className="w-12 h-12" />
                          <p className="text-sm text-center max-w-xs">Interactúa con el chat de la izquierda para ver cómo entra una nueva incidencia o pedido.</p>
                        </div>
                      )}
                    </div>
                  </>
                )}

                {activeTab === 'buildings' && (
                  <div className="flex-1 bg-zinc-50 p-6 overflow-y-auto">
                    <h2 className="text-xl font-semibold text-zinc-900 mb-6">Comunidades gestionadas</h2>
                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                      <div className="bg-white border border-zinc-200 rounded-xl p-5 shadow-sm">
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <h3 className="font-semibold text-zinc-900 text-base">Comunidad Los Olivos</h3>
                            <div className="text-xs text-zinc-500 flex items-center gap-1 mt-1"><MapPin className="w-3 h-3"/> C/ Mayor 12</div>
                          </div>
                          <span className="bg-red-50 text-red-600 border border-red-100 text-[10px] px-2 py-1 rounded-md font-medium">Requiere atención</span>
                        </div>
                        <div className="flex items-center gap-4 text-xs text-zinc-500 border-t border-zinc-100 pt-4">
                          <div className="flex items-center gap-1"><Building2 className="w-3 h-3" /> 4 Accesos</div>
                          <div className="flex items-center gap-1"><Clock className="w-3 h-3" /> Últ. rev: 12 May</div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'team' && (
                  <div className="flex-1 bg-zinc-50 p-6 overflow-y-auto">
                    <h2 className="text-xl font-semibold text-zinc-900 mb-6">Equipo Técnico</h2>
                    <div className="flex flex-col gap-3">
                      <div className="bg-white border border-zinc-200 rounded-xl p-4 flex items-center justify-between shadow-sm">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 font-semibold border border-indigo-100">
                            CM
                          </div>
                          <div>
                            <div className="font-semibold text-zinc-900 text-sm">Carlos M.</div>
                            <div className="text-xs text-zinc-500">Mantenimiento Zona Norte</div>
                          </div>
                        </div>
                        <span className="bg-emerald-50 text-emerald-600 border border-emerald-100 text-[10px] px-2.5 py-1 rounded-full font-medium flex items-center gap-1.5">
                          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> Disponible
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
`;

content = content.substring(0, startIndex) + newDemo + '\n\n' + content.substring(endIndex);
fs.writeFileSync(appPath, content);
console.log('Successfully replaced InteractiveDemo component');
