import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Users, 
  Eye,
  Target,
  Heart,
  Play,
  Star
} from 'lucide-react';
import { Link } from 'react-router-dom';
import heroBackground from '../assets/hero-background-original.jpeg';

const Home = () => {
  const [counters, setCounters] = useState({
    formacoes: 0,
    consultorias: 0,
    auditorias: 0,
    clientes: 0
  });

  // Animated counters effect
  useEffect(() => {
    const targets = {
      formacoes: 83,
      consultorias: 66,
      auditorias: 83,
      clientes: 20
    };

    const duration = 2000;
    const steps = 60;
    const stepTime = duration / steps;

    const intervals = Object.keys(targets).map(key => {
      const target = targets[key];
      const increment = target / steps;
      let current = 0;

      const interval = setInterval(() => {
        current += increment;
        if (current >= target) {
          current = target;
          clearInterval(interval);
        }
        setCounters(prev => ({ ...prev, [key]: Math.floor(current) }));
      }, stepTime);
      return interval;
    });

    return () => intervals.forEach(clearInterval);
  }, []);

  const mainServices = [
    {
      title: "Formação",
      description: "Desenvolva competências com a nossa oferta formativa",
      color: "bg-blue-600",
      textColor: "text-white",
      icon: <Users className="w-16 h-16 mx-auto mb-4 opacity-80" />
    },
    {
      title: "Consultoria", 
      description: "Melhore o desempenho da sua organização com as nossas soluções",
      color: "bg-red-600",
      textColor: "text-white",
      icon: <Target className="w-16 h-16 mx-auto mb-4 opacity-80" />
    },
    {
      title: "Auditoria",
      description: "Avalie o desempenho da sua organização",
      color: "bg-gray-600", 
      textColor: "text-white",
      icon: <Eye className="w-16 h-16 mx-auto mb-4 opacity-80" />
    }
  ];

  const services = [
    {
      title: "Gestão da Qualidade",
      image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    {
      title: "Gestão da Energia, Ambiente e Sustentabilidade", 
      image: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    {
      title: "Saúde e Segurança do Trabalho e Resposta à Emergência",
      image: "https://images.unsplash.com/photo-1584515933487-779824d29309?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    {
      title: "Nutrição e segurança alimentar",
      image: "https://images.unsplash.com/photo-1542838132-92c53300491e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    {
      title: "Floresta e Agro-negócio",
      image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    {
      title: "Resiliência",
      image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    }
  ];

  const whyChooseUs = [
    "Equipa especializada",
    "Inovação nos serviços", 
    "Confiada por +250 clientes",
    "Apoio personalizado"
  ];

  const testimonials = [
    {
      company: "TD Hotels",
      since: "Cliente desde 2013",
      text: "A Insite é uma empresa profissional, competente, responsável, pontual no cumprimento das suas obrigações e que executa o trabalho observando os parâmetros de qualidade exigidos.",
      fullName: "Avenida Empreendimentos Turísticos e Hoteleiros – TD Hotels"
    },
    {
      company: "LAM - Linhas Aéreas de Moçambique",
      since: "Cliente desde 2017", 
      text: "A Insite, Lda, demonstrou ter boa capacidade de execução e orientação da auditoria, ajudando a atingir os objectivos de forma prestativa, pontual e profissional.",
      fullName: "LAM Linhas Aéreas de Moçambique (Laboratório de Calibrações)"
    },
    {
      company: "TVSD Telecomunicações",
      since: "Cliente desde 2014",
      text: "Confirmamos que estamos muito satisfeitos com os serviços prestados e que, certamente, continuaremos a recorrer aos mesmos.",
      fullName: "TVSD Telecomunicações e Electrónica, Lda."
    },
    {
      company: "SGS MCNET", 
      since: "Cliente desde 2013",
      text: "Nós é que agradecemos pela Vossa orientação, ensinamentos e paciência. Certamente, que este grande feito para nós não seria possível sem a Vossa sábia colaboração.",
      fullName: "SGS MCNET (Projecto Janela Única Electrónica das Alfândegas)"
    },
    {
      company: "Indico Seguros",
      since: "Cliente desde 2018", 
      text: "As reuniões de acompanhamento de projecto, acompanhamento dos Planos de Acções, formação no âmbito da certificação, e a disponibilidade extraordinária, têm sido preponderantes para o sucesso.",
      fullName: "Indico Seguros"
    },
    {
      company: "Técnica Industrial Grupo JFS",
      since: "Cliente desde 2015",
      text: "A Insite é uma empresa profissional, competente, responsável, pontual no cumprimento das suas obrigações e que executa o trabalho observando os parâmetros de qualidade exigidos.",
      fullName: "Técnica Industrial Grupo JFS"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section 
        className="min-h-screen flex items-center justify-center text-white relative bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url('${heroBackground}')`
        }}
      >
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-6xl md:text-8xl font-bold mb-8">Improving Every Day</h1>
          <Button 
            className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 text-lg font-semibold mb-16 relative"
            asChild
          >
            <Link to="/sobre">
              SAIBA MAIS
              <span className="absolute -top-2 -right-2 bg-white text-red-600 rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
                10
              </span>
            </Link>
          </Button>
          
          {/* Main Services Cards */}
          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {mainServices.map((service, index) => (
              <Card key={index} className={`${service.color} ${service.textColor} border-0 hover:scale-105 transition-transform duration-300`}>
                <CardHeader className="text-center pb-2">
                  {service.icon}
                  <CardTitle className="text-2xl font-bold">{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-sm opacity-90">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-16 bg-slate-700 text-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-green-400 mb-2">+ {counters.formacoes}</div>
              <div className="text-lg">Formações realizadas</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-green-400 mb-2">+ {counters.consultorias}</div>
              <div className="text-lg">Consultorias realizadas</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-green-400 mb-2">+ {counters.auditorias}</div>
              <div className="text-lg">Auditorias realizadas</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-green-400 mb-2">+ {counters.clientes}</div>
              <div className="text-lg">Clientes certificados com apoio da InSite</div>
            </div>
          </div>
        </div>
      </section>

      {/* Our History Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <img 
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" 
                alt="Formação InSite" 
                className="rounded-lg shadow-lg w-full"
              />
            </div>
            <div>
              <h2 className="text-4xl font-bold text-slate-700 mb-6">A nossa história!</h2>
              <p className="text-lg text-gray-600 mb-6">
                A InSite, Lda é uma empresa privada Moçambicana fundada em 2010 para prestar serviços de 
                Consultoria, Auditoria e Formação na implementação de Normas internacionais de gestão 
                (ISO, FSSC, HACCP, BRC, Global GAP, entre outros referenciais).
              </p>
              <p className="text-lg text-gray-600 mb-8">
                A Nossa Equipa está unida por uma cultura que promove a cooperação para a Satisfação do Cliente 
                e a Melhoria Contínua, rumo à excelência.
              </p>
              <Button 
                className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 text-lg font-semibold relative"
                asChild
              >
                <Link to="/sobre">
                  SAIBA MAIS
                  <span className="absolute -top-2 -right-2 bg-white text-green-600 rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
                    15
                  </span>
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose InSite Section */}
      <section className="py-20 bg-slate-700 text-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-8">Porque escolher a InSite?</h2>
              <div className="grid grid-cols-2 gap-6">
                {whyChooseUs.map((reason, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <Heart className="w-8 h-8 text-green-400 flex-shrink-0" />
                    <span className="text-lg">{reason}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="bg-blue-600 rounded-lg p-8 text-center aspect-video flex items-center justify-center">
                <div>
                  <Play className="w-16 h-16 mx-auto mb-4" />
                  <p className="text-lg">Vídeo Institucional</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-slate-700 mb-12">Nossos Serviços</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                <div 
                  className="h-48 bg-cover bg-center rounded-t-lg"
                  style={{ backgroundImage: `url(${service.image})` }}
                ></div>
                <CardHeader>
                  <CardTitle className="text-lg text-slate-700">{service.title}</CardTitle>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-slate-700 mb-12">Testemunhos</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="flex justify-center mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <CardTitle className="text-lg text-slate-700">{testimonial.company}</CardTitle>
                  <CardDescription className="text-green-600 font-semibold">{testimonial.since}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 italic mb-4">"{testimonial.text}"</p>
                  <p className="text-sm font-semibold text-slate-700">{testimonial.fullName}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
