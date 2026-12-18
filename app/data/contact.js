// Contatos do site num lugar só: WhatsApp (com mensagem pronta por lugar), GitHub, LinkedIn e e-mail.
// As mensagens têm português e inglês ({ pt, en }); use t(...) para escolher e whatsappLink(texto) para montar o link.
// A mensagem das aulas fica em private-lessons.js (a que já existia, mantida a pedido do usuário).

export const WHATSAPP_NUMBER = "5521988120757";
export const GITHUB_URL = "https://github.com/bycauazin";
export const LINKEDIN_URL = "https://www.linkedin.com/in/caua-costa-santana/";
export const INSTAGRAM_URL = "https://www.instagram.com/bycauazin/";
export const EMAIL = "contact@bycauazin.com.br";

/** Link do WhatsApp com a mensagem já escrita (encodeURIComponent cuida de acentos, vírgulas e "!"). */
export function whatsappLink(text) {
  return text ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}` : `https://wa.me/${WHATSAPP_NUMBER}`;
}

export const whatsappMessages = {
  // cabeçalho e botão do topo da home
  top: { pt: "Oi, Cauã! Vim pelo seu site e quero conversar sobre um projeto.", en: "Hi, Cauã! I came from your website and I'd like to talk about a project." },
  // botão flutuante (fora das páginas de projeto)
  floating: { pt: "Oi, Cauã! Vim pelo seu site e tenho uma dúvida.", en: "Hi, Cauã! I came from your website and I have a question." },
  // contato / fim da página
  quote: { pt: "Oi, Cauã! Vim pelo seu site e quero um orçamento.", en: "Hi, Cauã! I came from your website and I'd like a quote." },
};

/** Mensagem das páginas de projeto, com o nome do projeto. */
export function projectMessage(name) {
  return {
    pt: `Oi, Cauã! Vi o projeto ${name} no seu site e quero algo parecido.`,
    en: `Hi, Cauã! I saw the ${name} project on your website and I'd like something similar.`,
  };
}
