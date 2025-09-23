import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle, Leaf, Shield, Users, TrendingUp, Award } from 'lucide-react';

const Services = () => {
  const services = [
    {
      title: "Gestão da Qualidade e Sustentabilidade",
      description: "Esta equipa ajuda-o a desenvolver, implementar e certificar sistemas de gestão",
      image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      icon: <CheckCircle className="w-8 h-8 text-blue-600" />,
      buttonNumber: "10",
      buttonColor: "bg-blue-600 hover:bg-blue-700"
    },
    {
      title: "Gestão da Energia, Ambiente e Sustentabilidade",
      description: "Mais do que uma obrigação legal, a gestão da Energia, Ambiente, Saúde e Segurança no Trabalho devem",
      image: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      icon: <Leaf className="w-8 h-8 text-green-600" />,
      buttonNumber: "11",
      buttonColor: "bg-green-600 hover:bg-green-700"
    },
    {
      title: "Saúde e Segurança do Trabalho e Resposta à Emergência",
      description: "A emergência pode acontecer apesar de todos os procedimentos de mitigação e sistemas de",
      image: "https://images.unsplash.com/photo-1584515933487-779824d29309?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      icon: <Shield className="w-8 h-8 text-red-600" />,
      buttonNumber: "12",
      buttonColor: "bg-red-600 hover:bg-red-700"
    },
    {
      title: "Nutrição e segurança alimentar",
      description: "A equipa desta unidade ajuda as Organizações a avaliar e melhorar a disponibilidade de alimentos seguros",
      image: "https://images.unsplash.com/photo-1542838132-92c53300491e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      icon: <Users className="w-8 h-8 text-orange-600" />,
      buttonNumber: "4",
      buttonColor: "bg-orange-600 hover:bg-orange-700"
    },
    {
      title: "Floresta e Agro-negócio",
      description: "Consultoria especializada para o sector florestal e agro-negócio",
      image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      icon: <TrendingUp className="w-8 h-8 text-green-700" />,
      buttonNumber: "5",
      buttonColor: "bg-green-700 hover:bg-green-800"
    },
    {
      title: "Resiliência",
      description: "Desenvolvimento de capacidades organizacionais para resiliência empresarial",
      image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      icon: <Award className="w-8 h-8 text-purple-600" />,
      buttonNumber: "6",
      buttonColor: "bg-purple-600 hover:bg-purple-700"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold text-slate-700 mb-8">
            Ajudamos as Organizações a serem mais competitivas e sustentáveis no mercado global
          </h1>
          
          <div className="w-24 h-1 bg-slate-700 mx-auto mb-8"></div>
          
          <h2 className="text-3xl font-bold text-slate-700 mb-4">
            Serviços de <span className="text-blue-600">Qualidade</span>
          </h2>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="hover:shadow-xl transition-shadow duration-300 bg-white">
                <div 
                  className="h-64 bg-cover bg-center"
                  style={{ backgroundImage: `url(${service.image})` }}
                ></div>
                
                <CardHeader className="pb-4">
                  <div className="flex items-center mb-4">
                    {service.icon}
                    <CardTitle className="text-xl text-slate-700 ml-3">
                      {service.title}
                    </CardTitle>
                  </div>
                </CardHeader>
                
                <CardContent className="pt-0">
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  
                  <Button 
                    className={`${service.buttonColor} text-white px-6 py-2 relative`}
                  >
                    Ler mais
                    <span className="absolute -top-2 -right-2 bg-white text-gray-800 rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
                      {service.buttonNumber}
                    </span>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-slate-700 mb-8">
            Estamos ansiosos por participar e ajudar a impulsionar o crescimento e a sustentabilidade dos seus negócios!
          </h2>
          
          <div className="max-w-4xl mx-auto text-lg text-gray-700 leading-relaxed space-y-6">
            <p>
              As nossas Unidades de Negócio estão unidas através de uma cultura que promove a cooperação 
              para a Satisfação do Cliente e Melhoria Contínua.
            </p>
            
            <p>
              Estamos comprometidos em impulsionar o crescimento e a sustentabilidade dos negócios, unidos por uma 
              cultura que valoriza a satisfação do cliente e a melhoria contínua. Nossas Unidades de Negócio são 
              peças interconectadas, impulsionando uma máquina coletiva de sucesso.
            </p>
            
            <p>
              Priorizamos a colaboração, a transparência e a busca incessante pela excelência, construindo relações 
              duradouras baseadas na confiança. Estamos ansiosos para embarcar nessa jornada conjunta, oferecendo não 
              apenas produtos ou serviços, mas uma experiência excepcional que destaca o melhor em nossos negócios.
            </p>
            
            <p className="font-semibold text-slate-700">
              Seja bem-vindo à nossa comunidade, onde a inovação e a excelência convergem para criar resultados excepcionais.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
