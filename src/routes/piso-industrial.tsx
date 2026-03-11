import { createFileRoute } from '@tanstack/react-router'

function PisoIndustrial() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      <h1 className="text-4xl font-bold mb-6 text-center text-gray-800">Serviço de Confecção de Piso Industrial</h1>
      <p className="text-xl text-center text-gray-600 mb-12">
        Soluções completas em pisos de alta resistência para indústrias, barracões, postos de combustíveis e estacionamentos.
      </p>

      <div className="mb-16">
        <h2 className="text-3xl font-bold mb-6 text-orange-600 border-b-2 border-orange-200 pb-2">Nosso Serviço</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <p className="text-lg text-gray-700 mb-4 leading-relaxed">
              Realizamos a confecção completa de pisos industriais em Telêmaco Borba e região, do preparo da base ao polimento final. Nossa equipe é especializada e utiliza equipamentos modernos como acabadoras de superfície (bailarinas) e nivelamento a laser.
            </p>
            <ul className="space-y-3 text-gray-700 text-lg">
              <li className="flex items-start"><span className="text-orange-500 mr-2 font-bold">✓</span> Preparo de base e lona</li>
              <li className="flex items-start"><span className="text-orange-500 mr-2 font-bold">✓</span> Armação de ferragens e telas soldadas</li>
              <li className="flex items-start"><span className="text-orange-500 mr-2 font-bold">✓</span> Lançamento e adensamento do concreto usinado</li>
              <li className="flex items-start"><span className="text-orange-500 mr-2 font-bold">✓</span> Nivelamento e sarrafeamento</li>
              <li className="flex items-start"><span className="text-orange-500 mr-2 font-bold">✓</span> Acabamento polido, camurçado ou vassourado</li>
              <li className="flex items-start"><span className="text-orange-500 mr-2 font-bold">✓</span> Cortes de junta de dilatação e aplicação de selante</li>
            </ul>
          </div>
          <div>
            <img src="https://placehold.co/800x600/eeeeee/999999?text=Equipe+Trabalhando+Piso+Industrial" alt="Equipe trabalhando em piso industrial" className="rounded-lg shadow-xl w-full h-auto" />
            <p className="text-sm text-center text-gray-500 mt-2 italic">* Fotos reais da nossa equipe e maquinário serão inseridas aqui *</p>
          </div>
        </div>
      </div>

      <div className="mb-16">
        <h2 className="text-3xl font-bold mb-6 text-orange-600 border-b-2 border-orange-200 pb-2">Galeria de Obras (Fotos Reais)</h2>
        <p className="text-gray-600 mb-8">Confira a qualidade do nosso acabamento em obras já entregues para nossos clientes.</p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="group relative rounded-lg overflow-hidden shadow-md">
            <img src="https://placehold.co/600x400/eeeeee/999999?text=Obra+Piso+Polido+1" alt="Obra de piso polido 1" className="w-full h-64 object-cover transform group-hover:scale-105 transition duration-300" />
            <div className="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center">
              <span className="text-white font-bold text-lg">Barracão Industrial</span>
            </div>
          </div>
          <div className="group relative rounded-lg overflow-hidden shadow-md">
            <img src="https://placehold.co/600x400/eeeeee/999999?text=Obra+Piso+Polido+2" alt="Obra de piso polido 2" className="w-full h-64 object-cover transform group-hover:scale-105 transition duration-300" />
            <div className="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center">
              <span className="text-white font-bold text-lg">Posto de Combustível</span>
            </div>
          </div>
          <div className="group relative rounded-lg overflow-hidden shadow-md">
            <img src="https://placehold.co/600x400/eeeeee/999999?text=Obra+Piso+Polido+3" alt="Obra de piso polido 3" className="w-full h-64 object-cover transform group-hover:scale-105 transition duration-300" />
            <div className="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center">
              <span className="text-white font-bold text-lg">Estacionamento</span>
            </div>
          </div>
          <div className="group relative rounded-lg overflow-hidden shadow-md">
            <img src="https://placehold.co/600x400/eeeeee/999999?text=Obra+Piso+Polido+4" alt="Obra de piso polido 4" className="w-full h-64 object-cover transform group-hover:scale-105 transition duration-300" />
            <div className="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center">
              <span className="text-white font-bold text-lg">Pátio de Manobras</span>
            </div>
          </div>
          <div className="group relative rounded-lg overflow-hidden shadow-md">
            <img src="https://placehold.co/600x400/eeeeee/999999?text=Obra+Piso+Polido+5" alt="Obra de piso polido 5" className="w-full h-64 object-cover transform group-hover:scale-105 transition duration-300" />
            <div className="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center">
              <span className="text-white font-bold text-lg">Supermercado</span>
            </div>
          </div>
          <div className="group relative rounded-lg overflow-hidden shadow-md">
            <img src="https://placehold.co/600x400/eeeeee/999999?text=Obra+Piso+Polido+6" alt="Obra de piso polido 6" className="w-full h-64 object-cover transform group-hover:scale-105 transition duration-300" />
            <div className="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center">
              <span className="text-white font-bold text-lg">Armazém</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-orange-100 rounded-xl p-8 text-center">
        <h2 className="text-2xl font-bold mb-4 text-orange-800">Solicite um Orçamento sem Compromisso</h2>
        <p className="text-lg text-orange-700 mb-6">
          Agende uma visita técnica na sua obra. Avaliamos a base, fazemos o levantamento das necessidades e apresentamos a melhor proposta para o seu piso.
        </p>
        <a href="https://wa.me/5500000000000" target="_blank" rel="noopener noreferrer" className="inline-block bg-green-500 text-white font-bold text-lg py-4 px-10 rounded-full shadow-lg hover:bg-green-600 transition duration-300 ease-in-out">
          Falar com um Consultor
        </a>
      </div>
    </div>
  )
}

export const Route = createFileRoute('/piso-industrial')({
  component: PisoIndustrial,
})
