import {
  createRootRoute,
  Outlet,
  HeadContent,
  Scripts,
  Link,
} from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'

import appCss from '../styles.css?url'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: 'Concreto Usinado Telêmaco Borba',
      },
    ],
    links: [
      {
        rel: 'stylesheet',
        href: appCss,
      },
    ],
  }),

  component: () => (
    <RootDocument>
      <div className="min-h-screen bg-gray-50 flex flex-col font-sans text-gray-900">
        <header className="bg-orange-600 text-white shadow-md sticky top-0 z-50">
          <div className="container mx-auto px-4 py-4 flex flex-col md:flex-row justify-between items-center">
            <Link to="/" className="text-2xl font-bold tracking-tight mb-4 md:mb-0 hover:text-orange-200 transition-colors">
              Concreto Usinado TB
            </Link>
            <nav className="flex space-x-6">
              <Link to="/" className="hover:text-orange-200 transition-colors font-medium [&.active]:text-orange-200 [&.active]:underline">
                Início
              </Link>
              <Link to="/artigos" className="hover:text-orange-200 transition-colors font-medium [&.active]:text-orange-200 [&.active]:underline">
                Artigos
              </Link>
              <Link to="/piso-industrial" className="hover:text-orange-200 transition-colors font-medium [&.active]:text-orange-200 [&.active]:underline">
                Piso Industrial
              </Link>
            </nav>
          </div>
        </header>
        <main className="flex-grow">
          <Outlet />
        </main>
        <footer className="bg-gray-800 text-white py-8 text-center mt-12">
          <div className="container mx-auto px-4">
            <h3 className="text-xl font-bold mb-4">Concreto Usinado Telêmaco Borba e Região</h3>
            <p className="mb-2">Atendendo com qualidade e rapidez em toda a região.</p>
            <p className="mb-4">Contato: (XX) XXXX-XXXX | contato@concretotb.com.br</p>
            <p className="text-sm text-gray-400">&copy; {new Date().getFullYear()} Concreto Usinado TB. Todos os direitos reservados.</p>
          </div>
        </footer>
      </div>
      <TanStackRouterDevtools />
    </RootDocument>
  ),
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}
