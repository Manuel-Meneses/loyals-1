"use client"

import { 
  Scale, 
  Lock, 
  Briefcase, 
  ShieldCheck, 
  Building, 
  Gavel, 
  MessageCircle,
  MapPin,
  Mail,
  Quote,
  TrendingUp,
  Award,
  Users,
  BriefcaseBusiness,
  Linkedin,
  ChevronRight
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState, useEffect } from "react"
import { motion } from "framer-motion"

// --- Variantes de Animación Premium ---
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
}

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
}

export default function HomePage() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeStep, setActiveStep] = useState(1)
  const [formData, setFormData] = useState({ name: '', email: '', caseType: '', message: '' })

  const WHATSAPP_NUMBER = "1234567890" 
  const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=Hola,%20requiero%20asistencia%20legal%20urgente.`

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  }

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 50);
          ticking = false;
        });
        ticking = true;
      }
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navLinks = [
    { name: "Inicio", href: "#inicio" },
    { name: "Áreas", href: "#areas" },
    { name: "La Firma", href: "#estadisticas" },
    { name: "Equipo", href: "#equipo" },
    { name: "Contacto", href: "#contacto" },
  ]

  return (
    <div className="min-h-screen bg-[#0D1117]/70 text-white selection:bg-[#C6A16B]/20 overflow-x-hidden">
      
      {/* Navigation */}
      <nav 
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          isScrolled ? "bg-[#0D1117]/60 backdrop-blur-md py-4 border-b border-white/5 shadow-2xl" : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <a href="#inicio" className="flex items-center gap-2 px-4 py-2 bg-white/5 ring-1 ring-white/10 backdrop-blur-md rounded-full hover:bg-white/10 transition-colors">
            <Scale className="w-5 h-5 text-[#C6A16B]" />
            <span className="font-bold tracking-wide text-sm sm:text-base">LEXNOVA</span>
          </a>

          <div className="hidden lg:flex items-center gap-2">
            {navLinks.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="px-4 py-2 rounded-full hover:bg-white/5 transition-colors text-sm font-medium text-white/70 hover:text-white"
              >
                {item.name}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer">
              <Button className="bg-[#25D366] text-[#0D1117] hover:bg-[#1b9a4a] rounded-full px-5 flex items-center gap-2 font-bold transition-transform hover:scale-105 shadow-[0_0_20px_rgba(37,211,102,0.3)]">
                <MessageCircle className="w-4 h-4 text-[#0D1117]" />
                <span className="hidden sm:inline"> WhatsApp Urgente</span>
              </Button>
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="inicio" className="relative min-h-screen flex items-center justify-center pt-20">
        <motion.div 
          initial={{ scale: 1.05, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url(https://images.unsplash.com/photo-1572025442646-866d16c84a54?auto=format&fit=crop&q=80)" }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-[#0D1117]/70 via-[#0D1117]/70 to-[#0D1117]" />
        </motion.div>

        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="relative z-10 flex flex-col items-center justify-center px-6 text-center mt-12 w-full"
        >
          <motion.h1 variants={fadeUp} className="text-5xl sm:text-6xl md:text-8xl font-medium tracking-tight mb-6 text-balance leading-tight text-[#FDFCFB] drop-shadow-lg">
            Defendiendo su <span className="text-[#C6A16B] relative whitespace-nowrap">
              Futuro
              <span className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#C6A16B] to-transparent opacity-50"></span>
            </span> y Patrimonio.
          </motion.h1>

          <motion.p variants={fadeUp} className="text-lg md:text-xl text-white/70 max-w-3xl mb-12 leading-relaxed text-pretty font-light">
            Un enfoque legal riguroso y humano para disputas corporativas y privadas complejas. Buscamos resultados sin comprometer la discreción.
          </motion.p>

          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 mb-16 w-full sm:w-auto">
            <a href="#contacto" className="w-full sm:w-auto">
              <Button size="lg" className="w-full sm:w-auto bg-[#FDFCFB] text-[#0D1117] hover:bg-white/90 rounded-full px-8 py-6 text-base font-bold transition-transform hover:scale-105 shadow-xl">
                Evaluar mi Caso
              </Button>
            </a>
            <a href="#estadisticas" className="w-full sm:w-auto">
              <Button size="lg" variant="outline" className="w-full sm:w-auto bg-white/5 ring-1 ring-white/10 backdrop-blur-md border-0 text-white hover:bg-white/10 rounded-full px-8 py-6 text-base font-medium">
                Conocer la Firma
              </Button>
            </a>
          </motion.div>
        </motion.div>
      </section>

      {/* Áreas de Práctica - NATIVE SLIDE MÓVIL (Optimizado GPU) */}
      <section id="areas" className="relative z-10 py-24 bg-[#0D1117]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp}
            className="mb-12 md:mb-16 md:text-center"
          >
            <h2 className="text-4xl md:text-5xl font-light tracking-tight mb-4 text-[#FDFCFB]">Especialidades de la Firma</h2>
            <p className="text-white/60 text-lg">Deslice para explorar nuestras áreas de práctica.</p>
          </motion.div>
          
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
            className="flex overflow-x-auto snap-x snap-mandatory hide-scrollbar gap-6 pb-8 -mx-6 px-6 md:grid md:grid-cols-2 xl:grid-cols-4 md:overflow-visible md:snap-none md:pb-0 md:mx-0 md:px-0 transform-gpu"
          >
            {[
              { icon: Briefcase, title: "Corporativo", desc: "Fusiones, adquisiciones y gobierno corporativo estratégico." },
              { icon: Gavel, title: "Litigios", desc: "Representación táctica en disputas comerciales y civiles." },
              { icon: ShieldCheck, title: "Penal Económico", desc: "Defensa estratégica en delitos de cuello blanco y compliance." },
              { icon: Building, title: "Bienes Raíces", desc: "Auditoría legal y fideicomisos inmobiliarios complejos." },
            ].map((item, index) => (
              <div key={index} className="w-[85vw] shrink-0 snap-center md:w-auto md:shrink rounded-3xl bg-[#161B22] border border-white/5 p-8 hover:bg-[#1C2128] transition-colors duration-300 group shadow-lg transform-gpu">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-[#C6A16B]/10 text-[#C6A16B] mb-6 md:group-hover:scale-110 transition-transform">
                  <item.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-medium mb-4 text-[#FDFCFB]">{item.title}</h3>
                <p className="text-white/60 leading-relaxed text-sm">{item.desc}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* SECCIÓN OFICINAS Y ESTADÍSTICAS */}
      <section id="estadisticas" className="relative z-10 py-24 px-6 bg-[#0B0F14] border-y border-white/5 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0D1117] via-[#0D1117]/95 to-[#0D1117]/80" />

        <div className="relative max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }} viewport={{ once: true }}
              className="relative aspect-square md:aspect-[4/3] lg:aspect-square rounded-[2.5rem] overflow-hidden ring-1 ring-white/10 shadow-2xl group"
            >
              <img 
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80" 
                alt="Oficinas LexNova"
                className="w-full h-full object-cover transition-transform duration-1000 md:group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D1117] via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-8 left-8">
                <div className="flex items-center gap-3 bg-[#0D1117]/80 backdrop-blur-md px-4 py-2 rounded-full ring-1 ring-white/20">
                  <Building className="w-4 h-4 text-[#C6A16B]" />
                  <span className="text-white text-sm font-medium tracking-wide">Sede Central Corporativa</span>
                </div>
              </div>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}>
              <motion.div variants={fadeUp} className="mb-12">
                <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-[#FDFCFB]">Trayectoria y Respaldo</h2>
                <p className="text-white/60 text-lg leading-relaxed font-light">
                  Nuestras instalaciones en el corazón financiero reflejan la solidez de nuestros resultados. Protegemos los intereses de nuestros clientes con rigor técnico, excelencia y una estructura de primer nivel.
                </p>
              </motion.div>

              <div className="grid grid-cols-2 gap-4 md:gap-6">
                {[
                  { icon: Award, number: "25+", label: "Años de Experiencia" },
                  { icon: BriefcaseBusiness, number: "850+", label: "Casos de Éxito" },
                  { icon: TrendingUp, number: "$2B+", label: "Capital Protegido" },
                  { icon: Users, number: "40+", label: "Profesionales" },
                ].map((stat, index) => (
                  <motion.div key={index} variants={fadeUp} className="flex flex-col p-6 rounded-3xl bg-[#161B22] border border-white/5 hover:border-[#C6A16B]/30 transition-colors duration-300">
                    <stat.icon className="w-7 h-7 text-[#C6A16B] mb-4" />
                    <h3 className="text-4xl lg:text-5xl font-bold text-[#FDFCFB] mb-2 drop-shadow-sm">{stat.number}</h3>
                    <p className="text-white/50 text-xs font-bold uppercase tracking-wider">{stat.label}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECCIÓN EL EQUIPO COMPUESTO - NATIVE SLIDE MÓVIL (Optimizado GPU) */}
      <section id="equipo" className="relative z-10 py-24 bg-[#0D1117]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="mb-12 md:mb-16 md:text-center">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-[#FDFCFB]">Nuestro Equipo Directivo</h2>
            <p className="text-white/60 text-lg max-w-2xl mx-auto">
              Abogados excepcionales con trayectoria comprobada en negociaciones exigentes.
            </p>
          </motion.div>
          
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
            className="flex overflow-x-auto snap-x snap-mandatory hide-scrollbar gap-8 pb-8 -mx-6 px-6 md:grid md:grid-cols-3 md:overflow-visible md:snap-none md:pb-0 md:mx-0 md:px-0 transform-gpu"
          >
            {[
              { img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80", name: "Dr. Alejandro Montes", role: "Socio Director - Litigios", bio: "Ex-magistrado con más de 20 años de experiencia en litigios corporativos de alta complejidad." },
              { img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80", name: "Dra. Sofía Lauren", role: "Socia - Derecho Corporativo", bio: "Especialista en M&A y reestructuración de pasivos. Ha liderado fusiones para empresas Fortune 500." },
              { img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80", name: "Dr. Martín Valdés", role: "Socio - Penal Económico", bio: "Referente en defensa penal empresaria, compliance y prevención de lavado de activos." }
            ].map((member, idx) => (
              <div key={idx} className="w-[85vw] shrink-0 snap-center md:w-auto md:shrink group rounded-3xl bg-[#161B22] border border-white/5 overflow-hidden transition-all duration-300 shadow-xl transform-gpu">
                <div className="h-72 overflow-hidden bg-black/20">
                  <img src={member.img} alt={member.name} loading="lazy" className="w-full h-full object-cover object-top transition-transform duration-700 md:group-hover:scale-105" />
                </div>
                <div className="p-8">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="text-xl font-bold text-[#FDFCFB]">{member.name}</h3>
                      <p className="text-[#C6A16B] text-sm font-medium mt-1">{member.role}</p>
                    </div>
                    <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-[#C6A16B] hover:text-[#0D1117] transition-colors text-white/50">
                      <Linkedin className="w-4 h-4" />
                    </a>
                  </div>
                  <p className="text-white/60 text-sm mt-4 leading-relaxed font-light">{member.bio}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Visión Humana Section - NATIVE SLIDE MÓVIL (Optimizado GPU) */}
      <section className="relative z-10 py-24 bg-[#0D1117] border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
            className="flex overflow-x-auto snap-x snap-mandatory hide-scrollbar gap-6 pb-8 -mx-6 px-6 lg:grid lg:grid-cols-2 lg:overflow-visible lg:snap-none lg:pb-0 lg:mx-0 lg:px-0 transform-gpu"
          >
            <div className="w-[85vw] shrink-0 snap-center lg:w-auto lg:shrink relative h-[400px] rounded-3xl overflow-hidden group bg-black/20 shadow-2xl transform-gpu">
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80')] bg-cover bg-center transition-transform duration-700 md:group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D1117]/95 via-[#0D1117]/40 to-transparent" />
              <div className="absolute bottom-0 left-0 p-8">
                <h3 className="text-2xl font-medium mb-2 text-[#FDFCFB]">Colaboración Rigurosa</h3>
                <p className="text-white/70 text-sm max-w-md font-light">Un equipo multidisciplinario que analiza cada ángulo de su caso.</p>
              </div>
            </div>

            <div className="w-[85vw] shrink-0 snap-center lg:w-auto lg:shrink relative h-[400px] rounded-3xl overflow-hidden group bg-black/20 shadow-2xl transform-gpu">
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&q=80')] bg-cover bg-center transition-transform duration-700 md:group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D1117]/95 via-[#0D1117]/40 to-transparent" />
              <div className="absolute bottom-0 left-0 p-8">
                <h3 className="text-2xl font-medium mb-2 text-[#FDFCFB]">Ética Inquebrantable</h3>
                <p className="text-white/70 text-sm max-w-md font-light">Abordamos cada mandato con absoluta lealtad, discreción y empatía.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Nuestro Método Section - NATIVE SLIDE MÓVIL (Optimizado GPU) */}
      <section id="metodo" className="relative z-10 py-24 bg-[#0D1117]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="rounded-3xl bg-[#0D1117] ring-1 ring-white/10 p-8 md:p-16 border border-white/5 shadow-2xl">
            <div className="text-center mb-12 md:mb-16">
              <h2 className="text-4xl md:text-5xl font-light tracking-tight mb-6 text-[#FDFCFB]">Nuestro Método</h2>
              <p className="text-lg text-white/60 max-w-2xl mx-auto font-light">Transformamos problemas complejos en soluciones predecibles.</p>
            </div>

            <div className="flex overflow-x-auto snap-x snap-mandatory hide-scrollbar gap-6 pb-4 -mx-8 px-8 md:grid md:grid-cols-2 lg:grid-cols-4 md:overflow-visible md:snap-none md:pb-0 md:mx-0 md:px-0 md:gap-8 transform-gpu">
              {[
                { step: "01", title: "Auditoría", desc: "Revisión profunda de los hechos y contingencias legales." },
                { step: "02", title: "Estrategia", desc: "Diseño de hoja de ruta orientada a sus intereses." },
                { step: "03", title: "Ejecución", desc: "Representación táctica en negociación o tribunales." },
                { step: "04", title: "Resolución", desc: "Cumplimiento y asesoramiento preventivo." },
              ].map((item) => (
                <div key={item.step} className="w-[75vw] shrink-0 snap-center md:w-auto md:shrink relative p-6 rounded-2xl bg-[#161B22] border border-white/5 transition-colors group transform-gpu">
                  <div className="text-4xl font-light text-white/20 mb-4 md:group-hover:text-white/40 transition-colors">{item.step}.</div>
                  <h3 className="text-lg font-medium mb-3 text-[#FDFCFB]">{item.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed font-light">{item.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Testimonios - NATIVE SLIDE MÓVIL (Optimizado GPU) */}
      <section id="testimonios" className="relative z-10 py-24 bg-[#0B0F14] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="mb-12 md:mb-16 md:text-center">
            <h2 className="text-4xl md:text-5xl font-light tracking-tight mb-4 text-[#FDFCFB]">Experiencia de Clientes</h2>
            <p className="text-white/60 text-lg max-w-2xl mx-auto font-light">La confianza se construye con resultados.</p>
          </motion.div>
          
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
            className="flex overflow-x-auto snap-x snap-mandatory hide-scrollbar gap-6 pb-8 -mx-6 px-6 md:grid md:grid-cols-3 md:overflow-visible md:snap-none md:pb-0 md:mx-0 md:px-0 transform-gpu"
          >
            {[
              { quote: "La capacidad de respuesta y la precisión estratégica del equipo fueron fundamentales para resolver nuestro conflicto societario sin llegar a tribunales.", author: "C. E. Mendizábal", role: "CEO, Grupo Inversor" },
              { quote: "Enfrentar un proceso penal económico es devastador. LexNova no solo aportó un rigor técnico impecable, sino también una contención humana invaluable.", author: "M. T. Valdés", role: "Directora Financiera" },
              { quote: "Confiamos en ellos para la auditoría de todos nuestros desarrollos. Su nivel de detalle previene problemas antes de que ocurran. Son verdaderos socios.", author: "Arq. R. D'Amico", role: "Socio Fundador" }
            ].map((testimonial, idx) => (
              <div key={idx} className="w-[85vw] shrink-0 snap-center md:w-auto md:shrink rounded-3xl bg-[#161B22] border border-white/5 p-8 flex flex-col justify-between transition-all duration-300 transform-gpu">
                <div>
                  <Quote className="w-8 h-8 text-[#C6A16B] mb-6 opacity-60" />
                  <p className="text-white/80 leading-relaxed text-sm italic mb-8 font-light">"{testimonial.quote}"</p>
                </div>
                <div className="pt-6 border-t border-white/10">
                  <h4 className="text-base font-bold text-[#FDFCFB]">{testimonial.author}</h4>
                  <p className="text-[#C6A16B] text-xs mt-1 uppercase tracking-wider font-bold">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Unificated Contact Section */}
      <section id="contacto" className="relative z-10 py-24 px-6 bg-[#0D1117]">
        <div className="max-w-5xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light tracking-tight mb-4 text-balance text-[#FDFCFB]">Inicie su Evaluación</h2>
            <p className="text-white/60 text-lg font-light">Guiaremos su caso con discreción y rigor desde el primer paso.</p>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {/* Abogado Contacto Profile */}
            <motion.div variants={fadeUp} className="rounded-3xl bg-[#C6A16B]/5 ring-1 ring-[#C6A16B]/20 p-8 shadow-2xl flex flex-col items-center text-center">
              <img
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80"
                alt="Dr. Montes"
                className="w-24 h-24 rounded-full object-cover ring-4 ring-[#C6A16B]/30 mb-6 bg-black/20"
                loading="lazy"
              />
              <h4 className="text-xl font-bold text-[#FDFCFB]">Dr. Alejandro Montes</h4>
              <p className="text-[#C6A16B] text-sm mb-6 font-medium">Socio Director</p>
              <div className="w-full flex flex-col gap-3">
                <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="w-full">
                  <Button variant="outline" className="w-full bg-[#C6A16B] text-[#0D1117] border-0 hover:bg-[#A68656] rounded-xl gap-2 h-12 transition-colors font-bold">
                    <MessageCircle className="w-5 h-5" />
                    WhatsApp
                  </Button>
                </a>
                <a href="mailto:contacto@lexnova.com" className="w-full">
                  <Button variant="outline" className="w-full bg-transparent border-white/20 text-white hover:bg-white/10 rounded-xl gap-2 h-12 transition-colors">
                    <Mail className="w-4 h-4" />
                    Correo
                  </Button>
                </a>
              </div>
            </motion.div>

            {/* Formulario Interactivo */}
            <motion.div variants={fadeUp} className="lg:col-span-2 rounded-3xl bg-[#FDFCFB] text-[#0D1117] overflow-hidden p-8 md:p-12 shadow-2xl border border-gray-200 relative">
              <div className="flex items-center gap-4 pb-8 mb-8 border-b border-gray-200">
                {[
                  { step: 1, title: "Información" },
                  { step: 2, title: "Detalles del Caso" },
                ].map((item) => (
                  <div key={item.step} className={`flex items-center gap-3 ${activeStep >= item.step ? 'text-[#0D1117]' : 'text-gray-400'}`}>
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg transition-colors duration-500 ${activeStep >= item.step ? 'bg-[#C6A16B] text-[#0D1117] shadow-md' : 'bg-gray-100 ring-1 ring-gray-200'}`}>
                      {item.step}
                    </div>
                    <span className="font-bold text-sm sm:text-base hidden sm:inline">{item.title}</span>
                  </div>
                ))}
              </div>

              <form className="space-y-6 relative overflow-hidden min-h-[300px]">
                {activeStep === 1 && (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6 absolute w-full">
                    <div>
                      <h3 className="text-2xl font-bold mb-1">Cuéntenos de usted</h3>
                      <p className="text-gray-500 font-medium text-sm">Información resguardada por secreto profesional.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label htmlFor="name" className="text-sm font-bold text-[#0D1117]">Nombre o Empresa</label>
                        <input type="text" id="name" value={formData.name} onChange={handleInputChange} className="w-full px-4 py-4 rounded-xl bg-white border border-gray-300 text-[#0D1117] focus:ring-2 focus:ring-[#C6A16B] focus:border-transparent transition-all outline-none shadow-sm" placeholder="Ej. Juan Pérez" />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="email" className="text-sm font-bold text-[#0D1117]">Correo Electrónico</label>
                        <input type="email" id="email" value={formData.email} onChange={handleInputChange} className="w-full px-4 py-4 rounded-xl bg-white border border-gray-300 text-[#0D1117] focus:ring-2 focus:ring-[#C6A16B] focus:border-transparent transition-all outline-none shadow-sm" placeholder="contacto@empresa.com" />
                      </div>
                    </div>
                    <div className="pt-4 flex justify-end">
                      <Button type="button" onClick={() => setActiveStep(2)} className="w-full sm:w-auto bg-[#0D1117] text-white hover:bg-gray-900 rounded-xl px-10 h-12 font-bold shadow-md">Siguiente</Button>
                    </div>
                  </motion.div>
                )}

                {activeStep === 2 && (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6 absolute w-full">
                    <div>
                      <h3 className="text-2xl font-bold mb-1">¿Qué requiere?</h3>
                      <p className="text-gray-500 font-medium text-sm">Seleccione el área y describa brevemente.</p>
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="caseType" className="text-sm font-bold text-[#0D1117]">Tipo de Asunto</label>
                      <select id="caseType" value={formData.caseType} onChange={handleInputChange} className="w-full px-4 py-4 rounded-xl bg-white border border-gray-300 text-[#0D1117] focus:ring-2 focus:ring-[#C6A16B] focus:border-transparent transition-all outline-none shadow-sm">
                        <option value="">Seleccione una opción</option>
                        <option value="Corporativo">Corporativo / Fusiones</option>
                        <option value="Litigios">Litigios Comerciales</option>
                        <option value="Penal">Penal Económico</option>
                        <option value="Bienes Raíces">Inmobiliario / Fideicomisos</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="message" className="text-sm font-bold text-[#0D1117]">Mensaje</label>
                      <textarea id="message" value={formData.message} onChange={handleInputChange} rows={3} className="w-full px-4 py-4 rounded-xl bg-white border border-gray-300 text-[#0D1117] focus:ring-2 focus:ring-[#C6A16B] focus:border-transparent transition-all outline-none resize-none shadow-sm" placeholder="Describa brevemente la situación..." />
                    </div>
                    <div className="flex justify-between gap-4 pt-4">
                      <Button type="button" onClick={() => setActiveStep(1)} variant="outline" className="bg-white border-gray-300 text-[#0D1117] hover:bg-gray-50 rounded-xl px-6 h-12 font-bold">Volver</Button>
                      <Button type="submit" className="w-full sm:w-auto bg-[#0D1117] text-[#C6A16B] hover:bg-gray-900 rounded-xl px-10 h-12 font-bold shadow-xl transition-transform hover:scale-105">Enviar Solicitud</Button>
                    </div>
                  </motion.div>
                )}
              </form>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Footer & Mapa Integrado */}
      <footer className="relative bg-[#050709] border-t border-white/5">
        <div className="relative w-full h-[400px] md:h-[450px] overflow-hidden">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3283.843666016183!2d-58.36780708423687!3d-34.60810236523916!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95a3352cbb2b8281%3A0x6a0de3cbfa898018!2sPuerto%20Madero%2C%20CABA!5e0!3m2!1ses!2sar!4v1680000000000!5m2!1ses!2sar" 
            width="100%" height="100%" style={{ border: 0, filter: 'grayscale(100%) invert(92%) contrast(83%) opacity(0.5)' }} 
            loading="lazy" className="absolute inset-0 pointer-events-none md:pointer-events-auto"
          />
          <div className="absolute top-1/2 left-6 md:left-24 -translate-y-1/2 z-10">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-[#0D1117]/95 backdrop-blur-xl ring-1 ring-[#C6A16B]/30 p-6 md:p-8 rounded-3xl max-w-sm shadow-2xl">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-[#C6A16B] rounded-2xl shadow-[0_0_15px_rgba(198,161,107,0.4)]">
                  <MapPin className="w-6 h-6 text-[#0D1117]" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-[#FDFCFB]">Sede Central</h3>
                  <p className="text-white/60 text-sm mb-4 font-light leading-relaxed">Av. Alicia Moreau de Justo 1150, Piso 12. Puerto Madero, CABA.</p>
                  <a href="#contacto" className="text-sm font-bold text-[#C6A16B] hover:text-white transition-colors flex items-center gap-1 group">
                    Obtener indicaciones <ChevronRight className="w-4 h-4 md:group-hover:translate-x-1 transition-transform"/>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="py-8 px-6 bg-[#0D1117]">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <Scale className="w-5 h-5 text-white/30" />
              <span className="text-sm font-bold tracking-wide text-white/30">LEXNOVA ABOGADOS</span>
            </div>
            <div className="flex flex-wrap justify-center gap-6">
              <a href="#" className="text-white/30 hover:text-white text-sm font-medium transition-colors">Términos</a>
              <a href="#" className="text-white/30 hover:text-white text-sm font-medium transition-colors">Privacidad</a>
              <a href="#" className="text-white/30 hover:text-white text-sm font-medium transition-colors">LinkedIn</a>
            </div>
            <p className="text-white/20 text-sm font-medium">© {new Date().getFullYear()} Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>

    </div>
  )
}