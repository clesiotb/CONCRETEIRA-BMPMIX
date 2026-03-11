import { createFileRoute, Link } from '@tanstack/react-router'

function Home() {
  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="w-full bg-orange-600 text-white py-20 px-4 text-center">
        <div className="container mx-auto max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 drop-shadow-lg">
            Concreto Usinado de Alta Qualidade
          </h1>
          <p className="text-xl md:text-2xl mb-8 font-light max-w-2xl mx-auto">
            A melhor solução em concreto para a sua obra em Telêmaco Borba e região. Rapidez, segurança e resistência.
          </p>
          <div className="flex justify-center gap-4">
            <Link to="/piso-industrial" className="bg-white text-orange-600 font-bold py-3 px-8 rounded-full shadow-lg hover:bg-gray-100 transition duration-300 ease-in-out">
              Conheça nossos serviços
            </Link>
            <a href="https://wa.me/5500000000000" target="_blank" rel="noopener noreferrer" className="bg-green-500 text-white font-bold py-3 px-8 rounded-full shadow-lg hover:bg-green-600 transition duration-300 ease-in-out">
              Fale conosco no WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="w-full py-16 px-4 bg-white">
        <div className="container mx-auto max-w-5xl text-center">
          <h2 className="text-3xl font-bold mb-8 text-gray-800">Por que escolher nosso concreto?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 border rounded-lg shadow-sm hover:shadow-md transition bg-gray-50">
              <div className="text-orange-500 text-4xl mb-4">⏱️</div>
              <h3 className="text-xl font-bold mb-2">Agilidade na Entrega</h3>
              <p className="text-gray-600">Nossa frota garante que o concreto chegue na hora certa para a sua obra em Telêmaco Borba e região.</p>
            </div>
            <div className="p-6 border rounded-lg shadow-sm hover:shadow-md transition bg-gray-50">
              <div className="text-orange-500 text-4xl mb-4">🏗️</div>
              <h3 className="text-xl font-bold mb-2">Qualidade Comprovada</h3>
              <p className="text-gray-600">Traços rigorosamente testados para garantir a resistência estrutural que o seu projeto exige.</p>
            </div>
            <div className="p-6 border rounded-lg shadow-sm hover:shadow-md transition bg-gray-50">
              <div className="text-orange-500 text-4xl mb-4">👷</div>
              <h3 className="text-xl font-bold mb-2">Atendimento Especializado</h3>
              <p className="text-gray-600">Equipe técnica pronta para orientar qual o melhor tipo de concreto para cada etapa da construção.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="w-full py-16 px-4 bg-gray-100">
        <div className="container mx-auto max-w-5xl">
          <h2 className="text-3xl font-bold mb-10 text-center text-gray-800">Especialistas em Pisos Industriais</h2>
          <div className="flex flex-col md:flex-row items-center gap-10">
            <div className="w-full md:w-1/2">
              <img src="https://placehold.co/600x400/eeeeee/999999?text=Foto+Real+do+Piso+Aqui" alt="Piso Industrial" className="rounded-xl shadow-lg w-full h-auto object-cover border-4 border-white" />
              <p className="text-sm text-center text-gray-500 mt-2 italic">* Fotos reais serão inseridas aqui *</p>
            </div>
            <div className="w-full md:w-1/2">
              <h3 className="text-2xl font-bold mb-4">Confecção de Piso Industrial</h3>
              <p className="text-gray-700 mb-6 leading-relaxed">
                Além do fornecimento de concreto usinado de ponta, oferecemos o serviço completo de execução de pisos industriais. 
                Utilizamos técnicas modernas de nivelamento e acabamento para garantir durabilidade extrema e facilidade de manutenção.
              </p>
              <ul className="mb-6 space-y-2 text-gray-700">
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Alta resistência a impactos e desgaste</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Nivelamento a laser para precisão absoluta</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Acabamento polido de fácil limpeza</li>
              </ul>
              <Link to="/piso-industrial" className="inline-block bg-orange-600 text-white font-bold py-2 px-6 rounded hover:bg-orange-700 transition">
                Saiba mais e veja fotos
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export const Route = createFileRoute('/')({
  component: Home,
})
