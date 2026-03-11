import { createFileRoute } from '@tanstack/react-router'

function Artigos() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      <h1 className="text-4xl font-bold mb-8 text-center text-gray-800">Tudo sobre Concreto Usinado</h1>
      <p className="text-xl text-center text-gray-600 mb-12">Informações, dicas e novidades sobre o mundo do concreto em Telêmaco Borba e região.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <article className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
          <img src="https://placehold.co/800x400/eeeeee/999999?text=O+Que+Eh+Concreto+Usinado" alt="O que é concreto usinado" className="w-full h-48 object-cover" />
          <div className="p-6">
            <h2 className="text-2xl font-bold mb-3 text-orange-600">O que é Concreto Usinado?</h2>
            <p className="text-gray-700 mb-4">
              O concreto usinado é aquele produzido em usinas concreteiras, com rigoroso controle de qualidade dos materiais (cimento, areia, brita e água) e aditivos. Ele chega pronto à sua obra, garantindo uniformidade e resistência muito superiores ao concreto misturado manualmente na obra.
            </p>
            <a href="#" className="text-orange-500 font-semibold hover:text-orange-700">Leia mais &rarr;</a>
          </div>
        </article>

        <article className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
          <img src="https://placehold.co/800x400/eeeeee/999999?text=Vantagens+do+Concreto+Usinado" alt="Vantagens do concreto usinado" className="w-full h-48 object-cover" />
          <div className="p-6">
            <h2 className="text-2xl font-bold mb-3 text-orange-600">Vantagens para a sua Obra</h2>
            <p className="text-gray-700 mb-4">
              Utilizar concreto usinado traz economia de tempo e espaço no canteiro de obras. Além disso, reduz o desperdício de materiais, melhora a organização da obra e garante que a estrutura terá exatamente a resistência projetada pelo engenheiro responsável (FCK).
            </p>
            <a href="#" className="text-orange-500 font-semibold hover:text-orange-700">Leia mais &rarr;</a>
          </div>
        </article>

        <article className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
          <img src="https://placehold.co/800x400/eeeeee/999999?text=Cuidados+na+Cura+do+Concreto" alt="Cuidados na cura do concreto" className="w-full h-48 object-cover" />
          <div className="p-6">
            <h2 className="text-2xl font-bold mb-3 text-orange-600">Cuidados na Cura do Concreto</h2>
            <p className="text-gray-700 mb-4">
              A cura é uma etapa fundamental para garantir a resistência final do concreto. Ela consiste em manter a umidade do material nos primeiros dias após a concretagem, evitando rachaduras, fissuras e perda de resistência devido à evaporação rápida da água.
            </p>
            <a href="#" className="text-orange-500 font-semibold hover:text-orange-700">Leia mais &rarr;</a>
          </div>
        </article>

        <article className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
          <img src="https://placehold.co/800x400/eeeeee/999999?text=Calculo+de+Volume" alt="Cálculo de volume de concreto" className="w-full h-48 object-cover" />
          <div className="p-6">
            <h2 className="text-2xl font-bold mb-3 text-orange-600">Como Calcular o Volume de Concreto?</h2>
            <p className="text-gray-700 mb-4">
              Aprenda a calcular a quantidade exata de concreto necessária para lajes, vigas e pilares. O cálculo preciso evita falta de material no meio da concretagem (o que pode comprometer a estrutura) ou sobras desnecessárias que geram desperdício de dinheiro.
            </p>
            <a href="#" className="text-orange-500 font-semibold hover:text-orange-700">Leia mais &rarr;</a>
          </div>
        </article>
      </div>
    </div>
  )
}

export const Route = createFileRoute('/artigos')({
  component: Artigos,
})
