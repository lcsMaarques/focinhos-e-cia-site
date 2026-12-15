import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import { Horarios } from "@/components/OpenStatus";
import { Stamp } from "@/components/Stamp";
import { empresa, horarios, marcas, servicos } from "@/content/site";

// Fotos autorizadas pelo cliente: basta colocar .jpg/.png/.webp em public/galeria (lidas no build).
const pastaGaleria = path.join(process.cwd(), "public", "galeria");
const fotos = fs.existsSync(pastaGaleria)
  ? fs.readdirSync(pastaGaleria).filter((f) => /\.(jpe?g|png|webp)$/i.test(f)).sort().slice(0, 6)
  : [];

const dias = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const { endereco: e } = empresa;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "PetStore",
  name: empresa.nome,
  description: empresa.descricao,
  url: empresa.url,
  telephone: empresa.telefone.tel,
  address: {
    "@type": "PostalAddress",
    streetAddress: e.rua,
    addressLocality: e.cidade,
    addressRegion: e.uf,
    postalCode: e.cep,
    addressCountry: "BR",
  },
  openingHoursSpecification: horarios.map((h) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: `https://schema.org/${dias[h.dia]}`,
    opens: h.abre,
    closes: h.fecha,
  })),
  paymentAccepted: empresa.pagamento,
  sameAs: [empresa.instagram.url, empresa.facebook],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <a className="pular" href="#conteudo">Pular para o conteúdo</a>

      <header className="topo">
        <a href="#" className="marca" aria-label="Focinhos & Cia, início">
          <Stamp className="marca-selo" />
          <span>Focinhos <i>&amp;</i> Cia</span>
        </a>
        <nav aria-label="Seções">
          <a href="#servicos">Serviços</a>
          <a href="#horarios">Horários</a>
          <a href="#chegar">Como chegar</a>
        </nav>
        <a className="botao botao-pequeno" href={empresa.whatsapp.link}>WhatsApp</a>
      </header>

      <main id="conteudo">
        <section className="hero" aria-labelledby="titulo">
          <div className="hero-texto">
            <p className="local">Pet shop em São Mateus, Juiz de Fora</p>
            <h1 id="titulo">Seu pet volta cheiroso, limpinho e cheio de carinho.</h1>
            <p className="lead">
              Cuidamos de cães e gatos no bairro e temos ração, petiscos e acessórios das marcas que você já conhece.
            </p>
            <div className="acoes">
              <a className="botao" href={empresa.whatsapp.link}>Chamar no WhatsApp</a>
              <a className="botao botao-linha" href={`tel:${empresa.telefone.tel}`}>Ligar {empresa.telefone.exibir}</a>
            </div>
          </div>
          <Stamp className="hero-selo" />
        </section>

        <p className="faixa">
          Cada focinho tem um desenho só dele, como uma impressão digital. <span>O cuidado aqui também é assim.</span>
        </p>

        <section id="servicos" className="servicos" aria-labelledby="t-servicos">
          <h2 id="t-servicos">O que tem na Focinhos</h2>
          <ul>
            {servicos.map((s) => (
              <li key={s.titulo}>
                <h3>{s.titulo}</h3>
                <p>{s.texto}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="galeria" aria-labelledby="t-galeria">
          <h2 id="t-galeria">Quem já passou por aqui</h2>
          {fotos.length > 0 && (
            <ul>
              {fotos.map((f) => (
                <li key={f}>
                  <Image src={`/galeria/${f}`} alt="Pet atendido na Focinhos & Cia" fill sizes="(max-width: 52rem) 50vw, 25vw" />
                </li>
              ))}
            </ul>
          )}
          <p>
            Os banhos de cada dia e os pets que saem daqui cheirosos estão no nosso Instagram.{" "}
            <a className="link-seta" href={empresa.instagram.url} target="_blank" rel="noopener">{empresa.instagram.usuario}</a>
          </p>
        </section>

        <section className="marcas" aria-labelledby="t-marcas">
          <h2 id="t-marcas">Marcas na prateleira</h2>
          <ul>
            {marcas.map((m) => <li key={m}>{m}</li>)}
          </ul>
        </section>

        <div className="visita">
          <section id="horarios" aria-labelledby="t-horarios">
            <h2 id="t-horarios">Horários</h2>
            <Horarios />
          </section>
          <section id="chegar" aria-labelledby="t-chegar">
            <h2 id="t-chegar">Como chegar</h2>
            <address>
              {e.rua}<br />
              {e.bairro}, {e.cidade} – {e.uf}<br />
              CEP {e.cep}
            </address>
            <a className="link-seta" href={empresa.mapa} target="_blank" rel="noopener">Abrir no mapa</a>
            <dl className="contatos">
              <div><dt>Telefone</dt><dd><a href={`tel:${empresa.telefone.tel}`}>{empresa.telefone.exibir}</a></dd></div>
              <div><dt>WhatsApp</dt><dd><a href={empresa.whatsapp.link}>{empresa.whatsapp.exibir}</a></dd></div>
              <div><dt>Instagram</dt><dd><a href={empresa.instagram.url} target="_blank" rel="noopener">{empresa.instagram.usuario}</a></dd></div>
              <div><dt>Pagamento</dt><dd>{empresa.pagamento}</dd></div>
            </dl>
          </section>
        </div>
      </main>

      <footer className="rodape">
        <p>Focinhos &amp; Cia · {e.rua}, {e.bairro}, {e.cidade}/{e.uf}</p>
        <p className="redes">
          <a href={empresa.instagram.url} target="_blank" rel="noopener">Instagram</a>
          <a href={empresa.facebook} target="_blank" rel="noopener">Facebook</a>
        </p>
        <a className="barra-whats" href={empresa.whatsapp.link}>Chamar no WhatsApp</a>
      </footer>

    </>
  );
}
