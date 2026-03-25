"use client"

import React, { useState, useEffect, ChangeEvent } from "react"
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
  Linkedin
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel"

export default function HomePage() {
  const [isScrolled, setIsScrolled] = useState(false)
  
  // Estado para el formulario interactivo
  const [activeStep, setActiveStep] = useState(1)
  const [formData, setFormData] = useState({ name: '', email: '', caseType: '', message: '' })

  const WHATSAPP_NUMBER = "1234567890" 
  const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=Hola,%20requiero%20asistencia%20legal%20urgente.`

  // FIX: Uso correcto de ChangeEvent de React para evitar el error de sintaxis del compilador
  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  }

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navLinks = [
    { name: "Inicio", href: "#inicio" },
    { name: "Áreas", href: "#areas" },
    { name: "El Equipo", href: "#equipo" },
    { name: "Contacto", href: "#contacto" },
  ]

  // --- DATOS DE LAS SECCIONES ---
  const areas = [
    { icon: Briefcase, title: "Corporativo", desc: "Fusiones, adquisiciones y gobierno corporativo estratégico." },
    { icon: Gavel, title: "Litigios", desc: "Representación táctica en disputas comerciales y civiles." },
    { icon: ShieldCheck, title: "Penal Económico", desc: "Defensa estratégica en delitos de cuello blanco y compliance." },
    { icon: Building, title: "Bienes Raíces", desc: "Auditoría legal y fideicomisos inmobiliarios complejos." },
  ]

  const estadisticas = [
    { icon: Award, number: "25+", label: "Años de Experiencia" },
    { icon: BriefcaseBusiness, number: "850+", label: "Casos de Éxito" },
    { icon: TrendingUp, number: "$2B+", label: "Capital Protegido" },
    { icon: Users, number: "40+", label: "Profesionales Legales" },
  ]

  const equipo = [
    { img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80", name: "Dr. Alejandro Montes", role: "Socio Director - Litigios", bio: "Ex-magistrado con más de 20 años de experiencia en litigios corporativos de alta complejidad y arbitraje internacional." },
    { img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80", name: "Dra. Sofía Lauren", role: "Socia - Derecho Corporativo", bio: "Especialista en M&A y reestructuración de pasivos. Ha liderado fusiones para empresas Fortune 500 en la región." },
    { img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80", name: "Dr. Martín Valdés", role: "Socio - Penal Económico", bio: "Referente en defensa penal empresaria, compliance y prevención de lavado de activos. Docente universitario." }
  ]

  const vision = [
    { img: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80", title: "Colaboración Rigurosa", desc: "Un equipo multidisciplinario que analiza cada ángulo de su caso." },
    { img: "https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&q=80", title: "Ética Inquebrantable", desc: "Abordamos cada mandato con absoluta lealtad, discreción y empatía." }
  ]

  const metodo = [
    { step: "01", title: "Auditoría", desc: "Revisión profunda de los hechos y contingencias." },
    { step: "02", title: "Estrategia", desc: "Diseño de una hoja de ruta orientada a sus intereses." },
    { step: "03", title: "Ejecución", desc: "Representación táctica en negociación o tribunales." },
    { step: "04", title: "Resolución", desc: "Aseguramiento del cumplimiento y asesoramiento preventivo." },
  ]

  const testimonios = [
    { quote: "La capacidad de respuesta y la precisión estratégica del equipo fueron fundamentales para resolver nuestro conflicto societario sin llegar a tribunales.", author: "C. E. Mendizábal", role: "CEO, Grupo Inversor del Sur" },
    { quote: "Enfrentar un proceso penal económico es devastador. LexNova no solo aportó un rigor técnico impecable, sino también una contención humana invaluable.", author: "M. T. Valdés", role: "Directora Financiera" },
    { quote: "Confiamos en ellos para la auditoría de todos nuestros desarrollos inmobiliarios. Su nivel de detalle previene problemas antes de que ocurran.", author: "Arq. R. D'Amico", role: "Socio Fundador" }
  ]

  return (
    <div className="min-h-screen bg-[#0D1117]/70 text-white selection:bg-[#C6A16B]/20">
      
      {/* Navigation (Fixed) */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? "bg-[#0D1117]/60 backdrop-blur-md py-4 border-b border-white/5" : "bg-transparent py-6"}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <a href="#inicio" className="flex items-center gap-2 px-4 py-2 bg-white/5 ring-1 ring-white/10 backdrop-blur-md rounded-full hover:bg-white/10 transition-colors">
            <Scale className="w-5 h-5 text-[#C6A16B]" />
            <span className="font-medium tracking-wide text-sm sm:text-base">LEXNOVA</span>
          </a>

          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((item) => (
              <a key={item.name} href={item.href} className="px-4 py-2 rounded-full hover:bg-white/5 transition-colors text-sm font-medium text-white/70 hover:text-white">
                {item.name}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer">
              <Button className="bg-[#25D366] text-[#0D1117] hover:bg-[#1b9a4a] rounded-full px-5 flex items-center gap-2 font-medium transition-transform hover:scale-105">
                <MessageCircle className="w-4 h-4" />
                <span className="hidden sm:inline"> WhatsApp Urgente</span>
              </Button>
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="inicio" className="relative min-h-screen flex items-center justify-center pt-20">
        <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url(https://images.unsplash.com/photo-1572025442646-866d16c84a54?auto=format&fit=crop&q=80)" }}>
          <div className="absolute inset-0 bg-gradient-to-b from-[#0D1117]/70 via-[#0D1117]/70 to-[#0D1117]" />
        </div>

        <div className="relative z-10 flex flex-col items-center justify-center px-6 text-center mt-12">
          <h1 className="text-5xl sm:text-6xl md:text-8xl font-medium tracking-tight mb-6 text-balance leading-tight text-[#FDFCFB]">
            Defendiendo su <span className="text-[#C6A16B]">Futuro</span> y Patrimonio.
          </h1>

          <p className="text-lg md:text-xl text-white/70 max-w-3xl mb-12 leading-relaxed text-pretty">
            Un enfoque legal riguroso y humano para disputas corporativas y privadas complejas. Buscamos resultados sin comprometer la discreción.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-16">
            <a href="#contacto">
              <Button size="lg" className="w-full sm:w-auto bg-[#FDFCFB] text-[#0D1117] hover:bg-white/90 rounded-full px-8 py-6 text-base font-medium transition-transform hover:scale-105 shadow-xl">
                Evaluar mi Caso
              </Button>
            </a>
            <a href="#contacto">
              <Button size="lg" variant="outline" className="w-full sm:w-auto bg-white/5 ring-1 ring-white/10 backdrop-blur-md border-0 text-white hover:bg-white/10 rounded-full px-8 py-6 text-base font-medium">
                Conocer la Firma
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Áreas de Práctica (Con Slider Nativo Limpio en Móvil) */}
      <section id="areas" className="relative z-10 py-24 px-6 bg-[#0D1117]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16 md:text-center">
            <h2 className="text-4xl md:text-5xl font-light tracking-tight mb-4 text-[#FDFCFB]">Especialidades de la Firma</h2>
            <p className="text-white/60 text-lg">Asesoramiento integral respaldado por décadas de experiencia.</p>
          </div>
          
          {/* Vista Desktop */}
          <div className="hidden md:grid md:grid-cols-2 xl:grid-cols-4 gap-6">
            {areas.map((item) => (
              <div key={item.title} className="rounded-3xl bg-white/[0.03] ring-1 ring-[#C6A16B]/10 backdrop-blur-sm p-8 hover:bg-white/[0.05] transition-all duration-300 group">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#C6A16B]/10 text-[#C6A16B] mb-6 group-hover:scale-110 transition-transform">
                  <item.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-medium mb-4 text-[#FDFCFB]">{item.title}</h3>
                <p className="text-white/60 leading-relaxed text-sm">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Vista Móvil (Slider limpio) */}
          <div className="md:hidden">
            <Carousel opts={{ align: "start" }} className="w-full">
              <CarouselContent className="-ml-4">
                {areas.map((item, index) => (
                  <CarouselItem key={index} className="pl-4 basis-[85%]">
                    <div className="h-full rounded-3xl bg-white/[0.03] ring-1 ring-[#C6A16B]/10 backdrop-blur-sm p-8 hover:bg-white/[0.05] transition-all duration-300 group">
                      <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#C6A16B]/10 text-[#C6A16B] mb-6">
                        <item.icon className="w-6 h-6" />
                      </div>
                      <h3 className="text-xl font-medium mb-4 text-[#FDFCFB]">{item.title}</h3>
                      <p className="text-white/60 leading-relaxed text-sm">{item.desc}</p>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>
          </div>
        </div>
      </section>

     {/* SECCIÓN OFICINAS Y ESTADÍSTICAS */}
      <section id="estadisticas" className="relative z-10 py-24 px-6 bg-[#0B0F14] border-y border-white/5 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            
            <div className="relative aspect-square md:aspect-[4/3] lg:aspect-square rounded-[2.5rem] overflow-hidden ring-1 ring-white/10 shadow-2xl group">
              <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80" alt="Oficinas LexNova" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D1117]/80 to-transparent opacity-70" />
            </div>

            <div>
              <div className="mb-12">
                <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-[#FDFCFB]">Trayectoria y Respaldo</h2>
                <p className="text-white/60 text-lg leading-relaxed font-light">
                  Nuestras instalaciones en el corazón financiero reflejan la solidez de nuestros resultados. Protegemos los intereses de nuestros clientes con rigor técnico, excelencia y una estructura de primer nivel.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 md:gap-6">
                {estadisticas.map((stat, index) => (
                  <div key={index} className="flex flex-col p-6 rounded-3xl bg-white/[0.02] ring-1 ring-white/5 hover:ring-[#C6A16B]/30 hover:bg-white/[0.04] transition-colors duration-300">
                    <stat.icon className="w-7 h-7 text-[#C6A16B] mb-4" />
                    <h3 className="text-4xl lg:text-5xl font-bold text-[#FDFCFB] mb-2 drop-shadow-sm">{stat.number}</h3>
                    <p className="text-white/50 text-xs font-bold uppercase tracking-wider">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section> 

      {/* Equipo Directivo (Con Slider Limpio en Móvil) */}
      <section id="equipo" className="relative z-10 py-24 px-6 bg-[#0D1117]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16 md:text-center">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-[#FDFCFB]">Nuestro Equipo Directivo</h2>
            <p className="text-white/60 text-lg max-w-2xl mx-auto">
              Abogados excepcionales con una trayectoria comprobada en las negociaciones y litigios más exigentes del mercado.
            </p>
          </div>
          
          {/* Vista Desktop */}
          <div className="hidden md:grid md:grid-cols-3 gap-8">
            {equipo.map((member, idx) => (
              <div key={idx} className="group rounded-3xl bg-white/[0.03] ring-1 ring-white/5 overflow-hidden hover:ring-[#C6A16B]/30 transition-all duration-300">
                <div className="h-72 overflow-hidden">
                  <img src={member.img} alt={member.name} className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105" />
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
                  <p className="text-white/60 text-sm mt-4 leading-relaxed">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Vista Móvil */}
          <div className="md:hidden">
            <Carousel opts={{ align: "start" }} className="w-full">
              <CarouselContent className="-ml-4">
                {equipo.map((member, idx) => (
                  <CarouselItem key={idx} className="pl-4 basis-[85%]">
                    <div className="h-full group rounded-3xl bg-white/[0.03] ring-1 ring-white/5 overflow-hidden transition-all duration-300">
                      <div className="h-72 overflow-hidden">
                        <img src={member.img} alt={member.name} className="w-full h-full object-cover object-top transition-transform duration-700" />
                      </div>
                      <div className="p-8">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h3 className="text-xl font-bold text-[#FDFCFB]">{member.name}</h3>
                            <p className="text-[#C6A16B] text-sm font-medium mt-1">{member.role}</p>
                          </div>
                        </div>
                        <p className="text-white/60 text-sm mt-4 leading-relaxed">{member.bio}</p>
                      </div>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>
          </div>

        </div>
      </section>

      {/* Visión Humana Section (Con Slider Limpio en Móvil) */}
      <section className="relative z-10 py-24 px-6 bg-[#0D1117] border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          {/* Vista Desktop */}
          <div className="hidden lg:grid lg:grid-cols-2 gap-6">
            {vision.map((item, idx) => (
              <div key={idx} className="relative h-[400px] rounded-3xl overflow-hidden group">
                <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" style={{ backgroundImage: `url(${item.img})` }} />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D1117]/95 via-[#0D1117]/40 to-transparent" />
                <div className="absolute bottom-0 left-0 p-8">
                  <h3 className="text-2xl font-medium mb-2 text-[#FDFCFB]">{item.title}</h3>
                  <p className="text-white/70 text-sm max-w-md">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Vista Móvil */}
          <div className="lg:hidden">
            <Carousel opts={{ align: "start" }} className="w-full">
              <CarouselContent className="-ml-4">
                {vision.map((item, idx) => (
                  <CarouselItem key={idx} className="pl-4 basis-[90%]">
                    <div className="relative h-[400px] rounded-3xl overflow-hidden group">
                      <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700" style={{ backgroundImage: `url(${item.img})` }} />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0D1117]/95 via-[#0D1117]/40 to-transparent" />
                      <div className="absolute bottom-0 left-0 p-8">
                        <h3 className="text-2xl font-medium mb-2 text-[#FDFCFB]">{item.title}</h3>
                        <p className="text-white/70 text-sm max-w-md">{item.desc}</p>
                      </div>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>
          </div>
        </div>
      </section>

      {/* Nuestro Método Section (Con Slider Limpio en Móvil) */}
      <section id="metodo" className="relative z-10 py-24 px-6 bg-[#0D1117]">
        <div className="max-w-7xl mx-auto">
          <div className="rounded-3xl bg-[#2B4C7E]/10 ring-1 ring-[#C6A16B]/15 p-8 md:p-16 border border-[#C6A16B]/10 shadow-2xl">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-light tracking-tight mb-6 text-[#FDFCFB]">Nuestro Método</h2>
              <p className="text-lg text-white/60 max-w-2xl mx-auto">
                Transformamos problemas legales complejos en soluciones predecibles.
              </p>
            </div>

            {/* Vista Desktop */}
            <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {metodo.map((item) => (
                <div key={item.step} className="relative p-6 rounded-2xl hover:bg-white/5 transition-colors group">
                  <div className="text-4xl font-light text-[#C6A16B]/30 mb-4 group-hover:text-[#C6A16B]/60 transition-colors">{item.step}.</div>
                  <h3 className="text-lg font-medium mb-3 text-[#FDFCFB]">{item.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>

            {/* Vista Móvil */}
            <div className="md:hidden">
              <Carousel opts={{ align: "start" }} className="w-full">
                <CarouselContent className="-ml-4">
                  {metodo.map((item) => (
                    <CarouselItem key={item.step} className="pl-4 basis-[85%]">
                      <div className="h-full relative p-6 rounded-2xl bg-white/[0.02] border border-white/5">
                        <div className="text-4xl font-light text-[#C6A16B]/30 mb-4">{item.step}.</div>
                        <h3 className="text-lg font-medium mb-3 text-[#FDFCFB]">{item.title}</h3>
                        <p className="text-white/50 text-sm leading-relaxed">{item.desc}</p>
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
              </Carousel>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonios (Con Slider Limpio en Móvil) */}
      <section id="testimonios" className="relative z-10 py-24 px-6 bg-[#0D1117] border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16 md:text-center">
            <h2 className="text-4xl md:text-5xl font-light tracking-tight mb-4 text-[#FDFCFB]">Experiencia de Nuestros Clientes</h2>
            <p className="text-white/60 text-lg max-w-2xl mx-auto">
              La confianza se construye con resultados. Conozca la perspectiva de quienes nos confiaron sus asuntos más críticos.
            </p>
          </div>
          
          {/* Vista Desktop */}
          <div className="hidden md:grid md:grid-cols-3 gap-6">
            {testimonios.map((testimonial, idx) => (
              <div key={idx} className="rounded-3xl bg-white/[0.02] ring-1 ring-white/10 backdrop-blur-sm p-8 flex flex-col justify-between hover:ring-[#C6A16B]/30 transition-all duration-300">
                <div>
                  <Quote className="w-8 h-8 text-[#C6A16B]/40 mb-6" />
                  <p className="text-white/80 leading-relaxed text-sm italic mb-8">"{testimonial.quote}"</p>
                </div>
                <div className="pt-6 border-t border-white/10">
                  <h4 className="text-base font-medium text-[#FDFCFB]">{testimonial.author}</h4>
                  <p className="text-[#C6A16B] text-xs mt-1 uppercase tracking-wider">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Vista Móvil */}
          <div className="md:hidden">
             <Carousel opts={{ align: "start" }} className="w-full">
              <CarouselContent className="-ml-4">
                {testimonios.map((testimonial, idx) => (
                  <CarouselItem key={idx} className="pl-4 basis-[90%]">
                    <div className="h-full rounded-3xl bg-white/[0.02] ring-1 ring-white/10 backdrop-blur-sm p-8 flex flex-col justify-between">
                      <div>
                        <Quote className="w-8 h-8 text-[#C6A16B]/40 mb-6" />
                        <p className="text-white/80 leading-relaxed text-sm italic mb-8">"{testimonial.quote}"</p>
                      </div>
                      <div className="pt-6 border-t border-white/10">
                        <h4 className="text-base font-medium text-[#FDFCFB]">{testimonial.author}</h4>
                        <p className="text-[#C6A16B] text-xs mt-1 uppercase tracking-wider">{testimonial.role}</p>
                      </div>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>
          </div>

        </div>
      </section>

      {/* Unificated Contact Section */}
      <section id="contacto" className="relative z-10 py-24 px-6 bg-[#0D1117]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light tracking-tight mb-4 text-balance text-[#FDFCFB]">Inicie su Evaluación</h2>
            <p className="text-white/60 text-lg">Guiaremos su caso con discreción y rigor desde el primer paso.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            
            {/* Abogado Contacto Profile - Tarjeta a la izquierda */}
            <div className="rounded-3xl bg-white/[0.03] ring-1 ring-white/5 backdrop-blur-xl p-8 shadow-2xl flex flex-col items-center text-center">
              <img
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80"
                alt="Dr. Montes"
                className="w-24 h-24 rounded-full object-cover ring-2 ring-[#C6A16B]/20 mb-6"
              />
              <h4 className="text-xl font-medium text-[#FDFCFB]">Dr. Alejandro Montes</h4>
              <p className="text-[#C6A16B] text-sm mb-6">Socio Director - Litigios</p>
              <div className="w-full flex flex-col gap-3">
                <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="w-full">
                  <Button variant="outline" className="w-full bg-[#C6A16B]/5 border-[#C6A16B]/20 text-[#C6A16B] hover:bg-[#C6A16B]/15 rounded-xl gap-2 h-12">
                    <MessageCircle className="w-4 h-4" />
                    WhatsApp Directo
                  </Button>
                </a>
                <a href="mailto:contacto@lexnova.com" className="w-full">
                  <Button variant="outline" className="w-full bg-white/5 border-white/10 text-white hover:bg-white/10 rounded-xl gap-2 h-12">
                    <Mail className="w-4 h-4" />
                    Email
                  </Button>
                </a>
              </div>
            </div>

            {/* Formulario Interactivo por Pasos */}
            <div className="lg:col-span-2 rounded-3xl bg-[#FDFCFB] text-[#0D1117] overflow-hidden p-8 md:p-12 shadow-2xl border border-gray-200">
              
              <div className="flex items-center gap-4 pb-10 mb-10 border-b border-gray-200">
                {[
                  { step: 1, title: "Información" },
                  { step: 2, title: "Detalles del Caso" },
                ].map((item) => (
                  <div key={item.step} className={`flex items-center gap-3 ${activeStep >= item.step ? 'text-[#0D1117]' : 'text-gray-400'}`}>
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold text-lg ${activeStep >= item.step ? 'bg-[#0D1117] text-white' : 'bg-gray-100 ring-1 ring-gray-200'}`}>
                      {item.step}
                    </div>
                    <span className="font-medium text-sm sm:text-base hidden sm:inline">{item.title}</span>
                  </div>
                ))}
              </div>

              <form className="space-y-6">
                
                {activeStep === 1 && (
                  <div className="space-y-6 animate-in fade-in slide-in-from-right-8 duration-500">
                    <h3 className="text-2xl font-medium mb-1">Cuéntenos de usted</h3>
                    <p className="text-gray-600 mb-6">Toda la información queda resguardada por secreto profesional.</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label htmlFor="name" className="text-sm font-semibold text-[#0D1117]">Nombre o Empresa</label>
                        <input type="text" id="name" value={formData.name} onChange={handleInputChange} className="w-full px-4 py-4 rounded-xl bg-gray-50 border border-gray-200 text-[#0D1117] placeholder:text-gray-400 focus:bg-white focus:ring-2 focus:ring-[#C6A16B] focus:border-[#C6A16B] transition-all outline-none" placeholder="Ej. Juan Pérez" />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="email" className="text-sm font-semibold text-[#0D1117]">Correo Electrónico</label>
                        <input type="email" id="email" value={formData.email} onChange={handleInputChange} className="w-full px-4 py-4 rounded-xl bg-gray-50 border border-gray-200 text-[#0D1117] placeholder:text-gray-400 focus:bg-white focus:ring-2 focus:ring-[#C6A16B] focus:border-[#C6A16B] transition-all outline-none" placeholder="contacto@empresa.com" />
                      </div>
                    </div>
                  </div>
                )}

                {activeStep === 2 && (
                    <div className="space-y-6 animate-in fade-in slide-in-from-right-8 duration-500">
                      <h3 className="text-2xl font-medium mb-1">¿Qué tipo de caso requiere?</h3>
                      <p className="text-gray-600 mb-6">Seleccione el área y escriba una descripción breve.</p>
                      <div className="space-y-2">
                          <label htmlFor="caseType" className="text-sm font-semibold text-[#0D1117]">Tipo de Asunto</label>
                          <select id="caseType" value={formData.caseType} onChange={handleInputChange} className="w-full px-4 py-4 rounded-xl bg-gray-50 border border-gray-200 text-[#0D1117] placeholder:text-gray-400 focus:bg-white focus:ring-2 focus:ring-[#C6A16B] focus:border-[#C6A16B] transition-all outline-none appearance-none">
                              <option value="">Seleccione una opción</option>
                              <option value="Corporativo">Corporativo / Fusiones</option>
                              <option value="Litigios">Litigios Comerciales</option>
                              <option value="Penal">Penal Económico</option>
                              <option value="Bienes Raíces">Inmobiliario / Fideicomisos</option>
                          </select>
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="message" className="text-sm font-semibold text-[#0D1117]">Mensaje (No incluya datos sensibles)</label>
                        <textarea id="message" value={formData.message} onChange={handleInputChange} rows={4} className="w-full px-4 py-4 rounded-xl bg-gray-50 border border-gray-200 text-[#0D1117] placeholder:text-gray-400 focus:bg-white focus:ring-2 focus:ring-[#C6A16B] focus:border-[#C6A16B] transition-all outline-none resize-none" placeholder="Describa brevemente la situación..." />
                      </div>
                    </div>
                )}

                {/* Botones de Navegación del Formulario */}
                <div className="flex justify-between gap-4 pt-8">
                  {activeStep === 2 && (
                      <Button type="button" onClick={() => setActiveStep(1)} variant="outline" className="bg-white border-gray-200 text-[#0D1117] hover:bg-gray-100 rounded-xl px-6 h-12">
                          Volver
                      </Button>
                  )}
                  {activeStep === 1 ? (
                      <Button type="button" onClick={() => setActiveStep(2)} className="w-full sm:w-auto ml-auto bg-[#0D1117] text-white hover:bg-gray-900 rounded-xl px-10 h-12 font-medium">
                          Siguiente
                      </Button>
                  ) : (
                      <Button type="submit" className="w-full sm:w-auto ml-auto bg-[#0D1117] text-white hover:bg-gray-900 rounded-xl px-10 h-12 font-medium shadow-lg transition-transform hover:scale-105">
                          Solicitar Evaluación Legal
                      </Button>
                  )}
                </div>
              </form>

            </div>
          </div>
        </div>
      </section>

      {/* Modern Map Section */}
      <section className="relative w-full h-[500px] bg-[#050709] border-t border-white/10 overflow-hidden">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3283.843666016183!2d-58.36780708423687!3d-34.60810236523916!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95a3352cbb2b8281%3A0x6a0de3cbfa898018!2sPuerto%20Madero%2C%20CABA!5e0!3m2!1ses!2sar!4v1680000000000!5m2!1ses!2sar" 
          width="100%" 
          height="100%" 
          style={{ border: 0, filter: 'grayscale(100%) invert(92%) contrast(83%) opacity(0.6)' }} 
          allowFullScreen={false} 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 pointer-events-none md:pointer-events-auto"
        />
        
        <div className="absolute top-1/2 left-6 md:left-24 -translate-y-1/2 z-10">
          <div className="bg-[#0D1117]/80 backdrop-blur-xl ring-1 ring-[#C6A16B]/20 p-6 rounded-2xl max-w-sm shadow-2xl">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-[#C6A16B]/10 rounded-xl">
                <MapPin className="w-6 h-6 text-[#C6A16B]" />
              </div>
              <div>
                <h3 className="text-lg font-medium mb-1 text-[#FDFCFB]">Visítenos</h3>
                <p className="text-white/60 text-sm mb-4">Av. Alicia Moreau de Justo 1150, Piso 12. Puerto Madero, CABA.</p>
                <a href="#contacto" className="text-sm font-medium text-[#C6A16B] hover:text-white transition-colors underline underline-offset-4">
                  Cómo llegar
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Minimalista */}
      <footer className="relative z-10 py-12 px-6 border-t border-white/5 bg-[#0D1117]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <Scale className="w-5 h-5 text-white/40" />
            <span className="text-sm font-medium tracking-wide text-white/40">LEXNOVA ABOGADOS</span>
          </div>
          
          <div className="flex gap-6">
            <a href="#" className="text-white/30 hover:text-white text-sm transition-colors">Términos Legales</a>
            <a href="#" className="text-white/30 hover:text-white text-sm transition-colors">Aviso de Privacidad</a>
            <a href="#" className="text-white/30 hover:text-white text-sm transition-colors">LinkedIn</a>
          </div>

          <p className="text-white/20 text-sm">© {new Date().getFullYear()} Todos los derechos reservados.</p>
        </div>
      </footer>

    </div>
  )
}