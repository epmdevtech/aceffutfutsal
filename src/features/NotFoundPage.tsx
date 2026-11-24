import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

export function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header isSubpage />
      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto w-full max-w-xl flex-1 px-4 pt-32 pb-20 text-center"
      >
        <h1 className="text-3xl font-black">Página não encontrada</h1>
        <p className="mt-4 text-muted">
          O endereço pode ter mudado ou o conteúdo ainda não foi publicado.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href="/" className="action-secondary px-5 py-2">
            Voltar ao início
          </a>
          <a href="/noticias" className="action-primary px-5 py-2">
            Ver notícias
          </a>
        </div>
      </main>
      <Footer />
    </div>
  );
}
