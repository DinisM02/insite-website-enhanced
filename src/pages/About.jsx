import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Eye, Target, Heart, Award } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">A NOSSA HISTÓRIA</h1>
            <h2 className="text-2xl text-gray-600 mb-12 leading-relaxed">
              IMPULSIONAR O CRESCIMENTO E A SUSTENTABILIDADE DOS SEUS NEGÓCIOS, 
              FAZ PARTE DA NOSSA HISTÓRIA
            </h2>
            
            <div className="text-left space-y-6 text-lg text-gray-700 leading-relaxed">
              <p>
                A InSite Lda, empresa de capital integralmente privado, foi criada em Moçambique, em 2010, 
                inicialmente sob a marca Nutriconsult. O objectivo era, então, apoiar a implementação de 
                Normas internacionais nas empresas da indústria agro-alimentar, permitindo que se qualificassem 
                como fornecedores no mercado local e/ou internacional.
              </p>
              
              <p>
                Contudo, fruto da experiência dos seus quadros, a oferta de serviços em breve se expandiu a 
                um leque mais vasto de organizações, passando a empresa a actuar em sectores tão diversos como 
                a indústria automóvel, indústria do desenvolvimento, administração pública, energia, logística, 
                construção civil, logística, hotelaria, produção agrícola, entre outros.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision, Mission, Values Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <Eye className="w-16 h-16 mx-auto mb-4 text-blue-600" />
                <CardTitle className="text-2xl text-blue-600">Visão</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 leading-relaxed">
                  Ser uma empresa de referência num mercado global de Organizações 
                  sustentáveis e orientadas para a excelência.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <Target className="w-16 h-16 mx-auto mb-4 text-green-600" />
                <CardTitle className="text-2xl text-green-600">Missão</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 leading-relaxed">
                  Ajudar as Organizações a encontrar, desenvolver e implementar soluções que 
                  lhes permitam ser mais eficazes, eficientes e, consequentemente, mais competitivas e 
                  sustentáveis em todos os mercados.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <Heart className="w-16 h-16 mx-auto mb-4 text-red-600" />
                <CardTitle className="text-2xl text-red-600">Valores</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 leading-relaxed">
                  Excelência Profissionalismo, Inovação, Competência, Optimismo e Seriedade.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Success Cases Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-8">CASOS DE SUCESSO</h2>
            
            <div className="flex justify-center mb-8">
              <Award className="w-24 h-24 text-blue-600" />
            </div>
            
            <div className="max-w-4xl mx-auto text-lg text-gray-700 leading-relaxed">
              <p className="mb-6">
                Em 2014, a empresa foi galardoada com dois importantes Prémios da Qualidade 
                (Melhor Serviço PME – INNOQ; e Melhor PME – SADC), consolidando-se como uma empresa 
                de referência no seu sector.
              </p>
              
              <p>
                Porém, no mesmo ano, a sociedade constatou que a designação inicial estava desajustada 
                da realidade da sua vasta actuação, tendo optado por adoptar a marca InSite, a qual traduz 
                a presença e estreito envolvimento da empresa com os seus clientes, independentemente do 
                seu sector e localização geográfica.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="py-20 bg-blue-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-8">Certificações</h2>
            
            {/* Certification Logos */}
            <div className="flex justify-center space-x-8 mb-12">
              <div className="bg-red-100 p-6 rounded-lg border-2 border-red-500">
                <div className="text-red-600 font-bold text-lg">INNO</div>
                <div className="text-sm text-red-600">Empresa Certificada</div>
                <div className="text-sm text-red-600">NM ISO 9001</div>
              </div>
              
              <div className="bg-green-100 p-6 rounded-lg border-2 border-green-500">
                <div className="text-green-600 font-bold text-lg">INNO</div>
                <div className="text-sm text-green-600">Empresa Certificada</div>
                <div className="text-sm text-green-600">NM ISO 14001</div>
              </div>
              
              <div className="bg-blue-100 p-6 rounded-lg border-2 border-blue-500">
                <div className="text-blue-600 font-bold text-lg">INNO</div>
                <div className="text-sm text-blue-600">Sistema Certificado</div>
                <div className="text-sm text-blue-600">NM ISO 45001</div>
              </div>
            </div>
            
            <div className="max-w-4xl mx-auto text-lg text-gray-700 leading-relaxed space-y-6">
              <p>
                Tendo em vista a sustentabilidade e satisfação de todas as partes interessadas 
                (accionistas, clientes, colaboradores, parceiros, fornecedores e comunidade onde se insere a empresa), 
                a InSite implementou um Sistema Integrado de Gestão da Qualidade (ISO 9001), Ambiente (ISO 14001) 
                e Saúde e Segurança no Trabalho (OHSAS 18001), cuja Certificação foi obtida em 2014 e renovada 
                anualmente desde então.
              </p>
              
              <p>
                Através desta Certificação, evidenciamos o nosso compromisso para monitorizar e melhorar 
                continuamente o desempenho dos nossos processos e apostar num atendimento especializado, 
                com o objectivo de satisfazer as necessidades específicas e agregar o máximo valor aos 
                negócios dos nossos Clientes.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
