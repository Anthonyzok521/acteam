import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Check, Copy, Download, Github, Ruler, Contrast, X } from "lucide-react";
import logoLight from "@/assets/logo-light.svg";

type Lang = "es" | "en";

const LOGOS = [
  {
    key: "white",
    file: "/brand/acteam-logo-white.svg",
    name: "acteam-logo-white.svg",
    preview: "bg-background",
    tag: { es: "Fondos oscuros", en: "Dark backgrounds" },
  },
  {
    key: "black",
    file: "/brand/acteam-logo-black.svg",
    name: "acteam-logo-black.svg",
    preview: "bg-foreground",
    tag: { es: "Fondos claros", en: "Light backgrounds" },
  },
] as const;

const content = {
  es: {
    back: "Volver al inicio",
    eyebrow: "// Marca",
    title: ["Pautas de", "marca."],
    intro:
      "Cómo utilizar correctamente el nombre y el logotipo de Advanced Community (acteam.dev). Al descargar o utilizar nuestros recursos gráficos, aceptas cumplir estas condiciones.",
    assetsEyebrow: "// Descargas",
    assetsTitle: "Logotipo oficial",
    copy: "Copiar SVG",
    copied: "Copiado",
    download: "Descargar",
    allowedEyebrow: "// Permitido",
    allowedTitle: "Usos permitidos",
    allowed: [
      ["Referencia e identificación", "Puedes usar el logotipo para referenciar, enlazar o mencionar a Advanced Community en artículos, portafolios, directorios de marcas (como theSVG), integraciones o comunicados de prensa."],
      ["Respeto a los archivos oficiales", "Utiliza siempre los archivos SVG o PNG oficiales sin alterar su estructura."],
    ],
    forbiddenEyebrow: "// Prohibido",
    forbiddenTitle: "Usos prohibidos",
    forbidden: [
      ["No modificar el logo", "No está permitido cambiar sus proporciones, rotarlo, deformarlo, agregarle sombras/efectos ni alterar sus trazos."],
      ["No usar como favicon ni icono de app", "El logotipo no puede utilizarse como favicon, avatar principal, icono de aplicación ni elemento identificador de un sitio web o producto de terceros."],
      ["No vender ni redistribuir comercialmente", "No se permite vender, licenciar, sublicenciar ni incluir el logotipo en paquetes de pago, plantillas o merchandising sin autorización expresa por escrito."],
      ["No insinuar respaldo o afiliación", "No puedes usar la marca de forma que sugiera que Advanced Community patrocina, respalda o es socia de tu proyecto si no existe un acuerdo formal."],
      ["No combinarlo con otras marcas", "No fusiones nuestro logo ni nuestro nombre con otros logotipos, símbolos o textos para crear una identidad compuesta."],
    ],
    spaceEyebrow: "// Legibilidad",
    spaceTitle: "Espacio y contraste",
    space: [
      ["Área de protección", "Deja siempre un espacio libre alrededor del logotipo equivalente al menos al 25% de su altura para que no se mezcle con otros elementos."],
      ["Contraste y color", "Usa la versión en blanco sobre fondos oscuros y la versión en negro sobre fondos claros. No apliques colores que dificulten su lectura ni lo coloques sobre imágenes muy recargadas."],
    ],
    legalEyebrow: "// Propiedad",
    legalTitle: "Derechos de autor",
    legal:
      "El logotipo y el nombre Advanced Community son propiedad exclusiva de Advanced Community. Su publicación en directorios públicos es únicamente para fines de referencia e identificación.",
    contact: "¿Necesitas un uso no cubierto aquí?",
    footer: "© 2026 Advanced Community. Todos los derechos reservados.",
  },
  en: {
    back: "Back to home",
    eyebrow: "// Brand",
    title: ["Brand", "guidelines."],
    intro:
      "How to properly use the Advanced Community (acteam.dev) name and logo. By downloading or using our brand assets, you agree to these terms.",
    assetsEyebrow: "// Downloads",
    assetsTitle: "Official logo",
    copy: "Copy SVG",
    copied: "Copied",
    download: "Download",
    allowedEyebrow: "// Allowed",
    allowedTitle: "Permitted uses",
    allowed: [
      ["Reference and identification", "You may use the logo to reference, link to or mention Advanced Community in articles, portfolios, brand directories (such as theSVG), integrations or press releases."],
      ["Use the official files", "Always use the official SVG or PNG files without altering their structure."],
    ],
    forbiddenEyebrow: "// Not allowed",
    forbiddenTitle: "Prohibited uses",
    forbidden: [
      ["Do not modify the logo", "Do not change its proportions, rotate, distort, add shadows/effects or alter its shapes."],
      ["Not as a favicon or app icon", "The logo may not be used as a favicon, main avatar, app icon or identifying element of a third-party website or product."],
      ["No sale or commercial redistribution", "You may not sell, license, sublicense or include the logo in paid bundles, templates or merchandise without express written permission."],
      ["No implied endorsement or affiliation", "Do not use the brand in a way that suggests Advanced Community sponsors, endorses or partners with your project unless a formal agreement exists."],
      ["Do not combine with other brands", "Do not merge our logo or name with other logos, symbols or text to create a composite identity."],
    ],
    spaceEyebrow: "// Legibility",
    spaceTitle: "Clear space and contrast",
    space: [
      ["Clear space", "Always leave free space around the logo equal to at least 25% of its height so it does not blend with other elements."],
      ["Contrast and color", "Use the white version on dark backgrounds and the black version on light backgrounds. Do not apply colors that hurt legibility or place it over busy images."],
    ],
    legalEyebrow: "// Ownership",
    legalTitle: "Copyright",
    legal:
      "The Advanced Community logo and name are the exclusive property of Advanced Community. Their publication in public directories is solely for reference and identification purposes.",
    contact: "Need a use not covered here?",
    footer: "© 2026 Advanced Community. All rights reserved.",
  },
};

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.4, delay },
});

const SectionHeader = ({ eyebrow, title, color = "text-primary" }: { eyebrow: string; title: string; color?: string }) => (
  <motion.div {...fadeUp()} className="mb-10">
    <span className={`${color} font-mono text-xs tracking-wider uppercase mb-3 block`}>{eyebrow}</span>
    <h2 className="text-3xl md:text-4xl font-bold tracking-tight">{title}</h2>
  </motion.div>
);

const LogoCard = ({ logo, lang, index }: { logo: (typeof LOGOS)[number]; lang: Lang; index: number }) => {
  const [copied, setCopied] = useState(false);
  const t = content[lang];

  const copySvg = async () => {
    const svg = await fetch(logo.file).then((r) => r.text());
    await navigator.clipboard.writeText(svg);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <motion.div
      {...fadeUp(index * 0.1)}
      className="group rounded-lg border border-border bg-card/50 overflow-hidden hover:border-muted-foreground/30 hover:bg-card transition-all duration-300"
    >
      <div className={`h-56 flex items-center justify-center border-b border-border ${logo.preview}`}>
        <img src={logo.file} alt={`Advanced Community logo (${logo.key})`} className="h-24 w-auto" />
      </div>
      <div className="p-5">
        <div className="flex items-center justify-between gap-3 mb-4">
          <span className="text-xs font-mono text-muted-foreground truncate">{logo.name}</span>
          <span className="inline-flex shrink-0 items-center gap-1.5 text-xs text-muted-foreground bg-secondary rounded-full px-2.5 py-1">
            <span className={`w-1.5 h-1.5 rounded-full ${logo.key === "white" ? "bg-primary" : "bg-accent"}`} />
            {logo.tag[lang]}
          </span>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={copySvg}
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-md border border-border text-foreground font-medium text-sm hover:bg-secondary transition-all"
          >
            {copied ? <Check className="w-4 h-4 text-accent" /> : <Copy className="w-4 h-4" />}
            {copied ? t.copied : t.copy}
          </button>
          <a
            href={logo.file}
            download={logo.name}
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-md bg-foreground text-background font-medium text-sm hover:opacity-90 transition-all"
          >
            <Download className="w-4 h-4" />
            {t.download}
          </a>
        </div>
      </div>
    </motion.div>
  );
};

const Brand = () => {
  const [lang, setLang] = useState<Lang>("es");
  const t = content[lang];

  return (
    <div lang={lang} className="min-h-screen bg-background">
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="container mx-auto flex items-center justify-between py-3 px-6">
          <a href="/" className="flex items-center gap-3">
            <img src={logoLight} alt="AC Team" className="h-6" />
            <span className="font-semibold text-foreground text-base">Advanced Community</span>
          </a>
          <div className="flex items-center gap-3">
            <div className="inline-flex rounded-md border border-border p-0.5 font-mono text-xs" role="group" aria-label="Language">
              {(["es", "en"] as const).map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => setLang(l)}
                  aria-pressed={lang === l}
                  className={`px-2.5 py-1 rounded uppercase transition-colors ${
                    lang === l ? "bg-secondary text-foreground" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>
            <a
              href="https://github.com/Advanced-Community"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-2 px-4 py-1.5 rounded-md border border-border text-foreground hover:bg-secondary transition-all text-sm"
            >
              <Github className="w-4 h-4" />
              GitHub
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden pt-36 pb-20">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full bg-primary/[0.07] blur-[120px]" />
          <div className="absolute top-10 left-1/4 w-[400px] h-[300px] rounded-full bg-accent/[0.05] blur-[100px]" />
        </div>
        <div className="relative z-10 container mx-auto px-6 max-w-5xl">
          <motion.a
            href="/"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            {t.back}
          </motion.a>
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-primary font-mono text-xs tracking-wider uppercase mb-4 block"
          >
            {t.eyebrow}
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-5xl md:text-7xl font-bold leading-[1.1] tracking-tight mb-6 text-gradient-hero"
          >
            {t.title[0]} <span className="text-gradient-primary">{t.title[1]}</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-lg text-muted-foreground max-w-2xl leading-relaxed"
          >
            {t.intro}
          </motion.p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 glow-line" />
      </section>

      <main className="container mx-auto px-6 max-w-5xl">
        {/* Assets */}
        <section className="py-20">
          <SectionHeader eyebrow={t.assetsEyebrow} title={t.assetsTitle} />
          <div className="grid md:grid-cols-2 gap-5">
            {LOGOS.map((logo, i) => (
              <LogoCard key={logo.key} logo={logo} lang={lang} index={i} />
            ))}
          </div>
        </section>

        {/* Allowed / forbidden */}
        <section className="py-20 border-t border-border">
          <div className="grid lg:grid-cols-[1fr_1.4fr] gap-12">
            <div>
              <SectionHeader eyebrow={t.allowedEyebrow} title={t.allowedTitle} color="text-accent" />
              <div className="space-y-3">
                {t.allowed.map(([head, body], i) => (
                  <motion.div key={head} {...fadeUp(i * 0.08)} className="rounded-lg border border-border bg-card/50 p-5">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="w-7 h-7 rounded-md bg-accent/10 flex items-center justify-center">
                        <Check className="w-4 h-4 text-accent" />
                      </span>
                      <h3 className="text-sm font-semibold text-foreground">{head}</h3>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">{body}</p>
                  </motion.div>
                ))}
              </div>
            </div>
            <div>
              <SectionHeader eyebrow={t.forbiddenEyebrow} title={t.forbiddenTitle} color="text-destructive" />
              <div className="space-y-3">
                {t.forbidden.map(([head, body], i) => (
                  <motion.div key={head} {...fadeUp(i * 0.08)} className="rounded-lg border border-border bg-card/50 p-5">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="w-7 h-7 rounded-md bg-destructive/10 flex items-center justify-center">
                        <X className="w-4 h-4 text-destructive" />
                      </span>
                      <h3 className="text-sm font-semibold text-foreground">{head}</h3>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">{body}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Clear space */}
        <section className="py-20 border-t border-border">
          <SectionHeader eyebrow={t.spaceEyebrow} title={t.spaceTitle} />
          <div className="grid md:grid-cols-2 gap-5">
            {t.space.map(([head, body], i) => {
              const Icon = i === 0 ? Ruler : Contrast;
              return (
                <motion.div
                  key={head}
                  {...fadeUp(i * 0.1)}
                  className="rounded-lg border border-border bg-card/50 p-6 hover:border-primary/30 hover:bg-card transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center mb-5">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2 text-foreground">{head}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{body}</p>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* Legal */}
        <section className="py-20 border-t border-border">
          <SectionHeader eyebrow={t.legalEyebrow} title={t.legalTitle} />
          <motion.div {...fadeUp()} className="rounded-lg border border-border bg-card/30 p-8 md:p-10">
            <p className="font-mono text-sm text-foreground mb-3">All rights reserved. © Advanced Community.</p>
            <p className="text-muted-foreground leading-relaxed max-w-3xl">{t.legal}</p>
            <p className="text-sm text-muted-foreground mt-6 pt-6 border-t border-border">
              {t.contact}{" "}
              <a href="mailto:support@acteam.dev" className="text-primary hover:underline underline-offset-4">
                support@acteam.dev
              </a>
            </p>
          </motion.div>
        </section>
      </main>

      <footer className="border-t border-border py-10">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <img src={logoLight} alt="AC Team" className="h-5" />
              <span className="font-medium text-sm text-foreground">Advanced Community</span>
            </div>
            <p className="text-xs text-muted-foreground">{t.footer}</p>
            <a
              href="https://github.com/Advanced-Community"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <Github className="w-5 h-5" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Brand;
