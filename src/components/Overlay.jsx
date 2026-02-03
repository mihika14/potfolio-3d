

const Overlay = () => {
    return (
        <div className="absolute top-0 left-0 w-full h-full pointer-events-auto overflow-y-auto overflow-x-hidden scroll-smooth">
            {/* Wrapper to allow scrolling over fixed 3D background */}
            <div className="w-full min-h-screen p-8 md:p-14 flex flex-col z-10 relative">

                {/* --- HEADER --- */}
                <header className="flex justify-between items-start w-full mb-20">
                    <div>
                        <h1 className="font-mono text-xl md:text-2xl font-bold tracking-widest uppercase flex items-center gap-2 text-white">
                            <span className="w-3 h-3 bg-neon-yellow rounded-full animate-pulse"></span>
                            ANTIGRAVITY<span className="text-neon-yellow">.AI</span>
                        </h1>
                        <p className="text-[10px] md:text-xs text-gray-400 font-mono tracking-tighter mt-1">EST. 2026 // SYSTEM V 1.0.4</p>
                    </div>
                    <nav className="hidden md:block">
                        <ul className="flex gap-8 text-xs font-mono tracking-wider text-gray-400">
                            <li className="cursor-pointer hover:text-white hover:underline decoration-neon-yellow underline-offset-4 transition-all"><a href="#work">PROJECTS</a></li>
                            <li className="cursor-pointer hover:text-white hover:underline decoration-neon-yellow underline-offset-4 transition-all"><a href="#team">TEAM</a></li>
                            <li className="cursor-pointer hover:text-white hover:underline decoration-neon-yellow underline-offset-4 transition-all align-middle border border-gray-600 px-3 py-1 rounded hover:bg-white hover:text-black">ACCESS_NODE</li>
                        </ul>
                    </nav>
                </header>

                {/* --- HERO SECTION --- */}
                <section className="flex flex-col gap-6 min-h-[70vh]">

                    {/* Animated Badge */}
                    <div className="inline-flex items-center gap-2 border border-gray-800 bg-black/50 backdrop-blur-sm px-3 py-1 w-fit rounded-full">
                        <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                        <span className="text-[10px] font-mono tracking-widest text-gray-300 uppercase">Neural Net Status: ONLINE</span>
                    </div>

                    {/* Hero Title */}
                    <h2 className="text-5xl md:text-7xl font-bold leading-[0.9] tracking-tighter text-white">
                        INTELLIGENCE <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-100 via-gray-400 to-gray-800">REDEFINED</span>
                    </h2>

                    {/* Description */}
                    <p className="text-sm md:text-base text-gray-400 font-mono leading-relaxed border-l-2 border-neon-yellow pl-4 max-w-lg bg-black/30 backdrop-blur-sm p-4 rounded-r">
                        We are building autonomic reasoning agents capable of recursive self-improvement.
                        Harnessing the power of <span className="text-white">generative models</span> and <span className="text-white">physics simulations</span> to solve humanity's hardest problems.
                    </p>

                    {/* Input */}
                    <div className="mt-8 relative group w-full max-w-md">
                        <label className="text-[10px] font-mono text-neon-yellow mb-1 block uppercase tracking-wider">
                            Initialize Contact Sequence
                        </label>
                        <div className="flex bg-black/80 border border-gray-700 focus-within:border-neon-yellow transition-all duration-300 rounded overflow-hidden p-1">
                            <input
                                type="email"
                                placeholder="ENTER_EMAIL_ADDRESS..."
                                className="bg-transparent text-white font-mono text-sm w-full outline-none px-3 placeholder:text-gray-700"
                            />
                            <button className="bg-white text-black font-mono text-xs font-bold px-5 py-2 hover:bg-neon-yellow hover:scale-105 transition-all">
                                TRANSMIT
                            </button>
                        </div>
                        <p className="text-[9px] text-gray-600 mt-2 font-mono ml-1">
                            * ENCRYPTED CONNECTION ESTABLISHED. PACKET LOSS: 0.0%
                        </p>
                    </div>
                </section>

                {/* --- PROJECTS SECTION --- */}
                <section id="work" className="min-h-screen py-20 flex flex-col justify-center">
                    <h3 className="text-sm font-mono text-neon-yellow tracking-widest mb-10 border-b border-gray-800 pb-2 w-fit">/// SELECTED WORKS</h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* Project Card 1 */}
                        <div className="group border border-gray-800 bg-black/60 backdrop-blur-md hover:border-neon-yellow transition-all duration-500 overflow-hidden relative">
                            <div className="h-40 bg-gradient-to-br from-gray-900 to-black relative">
                                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
                                <div className="absolute bottom-4 left-4 text-4xl font-bold text-gray-800 group-hover:text-white transition-colors duration-500">01</div>
                            </div>
                            <div className="p-6">
                                <h4 className="text-xl font-bold text-white mb-2 group-hover:text-neon-yellow transition-colors">AETHER CORE</h4>
                                <p className="text-xs text-gray-400 font-mono leading-relaxed mb-4">
                                    Autonomous infrastructure scaling using predictive neural networks.
                                    Reduced server costs by 40% for localized clusters.
                                </p>
                                <div className="flex gap-2">
                                    <span className="text-[9px] border border-gray-700 text-gray-500 px-2 py-1 rounded">PYTORCH</span>
                                    <span className="text-[9px] border border-gray-700 text-gray-500 px-2 py-1 rounded">KUBERNETES</span>
                                </div>
                            </div>
                        </div>

                        {/* Project Card 2 */}
                        <div className="group border border-gray-800 bg-black/60 backdrop-blur-md hover:border-electric-blue transition-all duration-500 overflow-hidden relative">
                            <div className="h-40 bg-gradient-to-br from-gray-900 to-black relative">
                                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
                                <div className="absolute bottom-4 left-4 text-4xl font-bold text-gray-800 group-hover:text-white transition-colors duration-500">02</div>
                            </div>
                            <div className="p-6">
                                <h4 className="text-xl font-bold text-white mb-2 group-hover:text-electric-blue transition-colors">SYNTHETIC_VISION</h4>
                                <p className="text-xs text-gray-400 font-mono leading-relaxed mb-4">
                                    Real-time anomaly detection in manufacturing lines using edge-deployed computer vision models.
                                </p>
                                <div className="flex gap-2">
                                    <span className="text-[9px] border border-gray-700 text-gray-500 px-2 py-1 rounded">OPENCV</span>
                                    <span className="text-[9px] border border-gray-700 text-gray-500 px-2 py-1 rounded">IOT</span>
                                </div>
                            </div>
                        </div>

                        {/* Project Card 3 */}
                        <div className="group border border-gray-800 bg-black/60 backdrop-blur-md hover:border-green-400 transition-all duration-500 overflow-hidden relative md:col-span-2">
                            <div className="h-40 bg-gradient-to-br from-gray-900 to-black relative">
                                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
                                <div className="absolute bottom-4 left-4 text-4xl font-bold text-gray-800 group-hover:text-white transition-colors duration-500">03</div>
                            </div>
                            <div className="p-6 flex flex-col md:flex-row justify-between items-end gap-4">
                                <div>
                                    <h4 className="text-xl font-bold text-white mb-2 group-hover:text-green-400 transition-colors">CHRONOS PROTOCOL</h4>
                                    <p className="text-xs text-gray-400 font-mono leading-relaxed max-w-md">
                                        Temporal data forecasting engine for financial markets.
                                        Utilizing transformer architectures to predict macro-trends.
                                    </p>
                                </div>
                                <div className="flex gap-2">
                                    <span className="text-[9px] border border-gray-700 text-gray-500 px-2 py-1 rounded">RUST</span>
                                    <span className="text-[9px] border border-gray-700 text-gray-500 px-2 py-1 rounded">WASM</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* --- TEAM SECTION --- */}
                <section id="team" className="min-h-[50vh] py-20 border-t border-gray-900">
                    <h3 className="text-sm font-mono text-neon-yellow tracking-widest mb-10 w-fit">/// OPERATORS</h3>

                    <div className="flex flex-col md:flex-row gap-10">
                        {/* Member 1 */}
                        <div className="flex-1 flex gap-4 p-4 hover:bg-white/5 transition-colors rounded-lg group text-white">
                            <div className="w-16 h-16 bg-gray-800/50 rounded flex items-center justify-center font-mono text-xs text-gray-500 group-hover:text-white group-hover:bg-neon-yellow group-hover:text-black transition-all">IMG_01</div>
                            <div>
                                <h5 className="font-bold text-lg">DR. ALARA VANE</h5>
                                <p className="text-[10px] font-mono text-neon-yellow mb-2">LEAD RESEARCHER</p>
                                <p className="text-xs text-gray-400 leading-relaxed">Ex-DeepMind. Specializing in reinforcement learning and sparse auto-encoders.</p>
                            </div>
                        </div>

                        {/* Member 2 */}
                        <div className="flex-1 flex gap-4 p-4 hover:bg-white/5 transition-colors rounded-lg group text-white">
                            <div className="w-16 h-16 bg-gray-800/50 rounded flex items-center justify-center font-mono text-xs text-gray-500 group-hover:text-white group-hover:bg-electric-blue group-hover:text-black transition-all">IMG_02</div>
                            <div>
                                <h5 className="font-bold text-lg">KAIUS THORN</h5>
                                <p className="text-[10px] font-mono text-electric-blue mb-2">SYSTEMS ARCHITECT</p>
                                <p className="text-xs text-gray-400 leading-relaxed">Scaling distributed systems to handle petabyte-scale datasets for training runs.</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* --- FOOTER --- */}
                <footer className="w-full flex md:flex-row justify-between items-end gap-4 py-8 border-t border-gray-900">
                    <div className="flex gap-4 text-[10px] font-mono text-gray-600 uppercase tracking-widest">
                        <span>ANTIGRAVITY SYSTEMS</span>
                        <span>•</span>
                        <span>BERLIN / SAN FRANCISCO</span>
                    </div>
                    <div className="text-right">
                        <p className="text-3xl md:text-5xl font-bold text-gray-800 hover:text-white transition-colors cursor-default select-none">
                            2026
                        </p>
                    </div>
                </footer>

            </div>
        </div>
    )
}

export default Overlay
