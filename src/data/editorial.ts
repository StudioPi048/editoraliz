export interface EditorialMetadata {
  author?: string;
  description?: string;
  themes?: string[];
  illustrator?: string;
  editor?: string;
  publisher?: string;
  pages?: number;
  format?: string;
  edition?: string;
  variation?: string;
  year?: number;
}

export const themeLabels: Record<string, string> = {
  "memoria-familia": "Memória e família",
  "autoconhecimento": "Autoconhecimento",
  "psicogenealogia": "Psicogenealogia",
  "infancia-gestacao": "Infância e gestação",
  "espiritualidade": "Espiritualidade",
  "relacoes-trabalho": "Relações e trabalho",
};

export const editorial: Record<string, EditorialMetadata> = {
  "vladimir-tabua-esmeralda": { author: "Cláudia Valéria Forones", description: "Um adolescente encontra uma tábua enigmática e atravessa mundos onde precisa encarar os próprios medos.", themes: ["autoconhecimento"], illustrator: "Will Souza", pages: 103, format: "Brochura", year: 2026 },
  "irma-clecy": { author: "Denilson Baccin, sobrinhos e sobrinhos-netos", description: "A trajetória de Irmã Clecy, entre o acolhimento a migrantes na Europa e a busca pelas raízes da família Baccin.", themes: ["memoria-familia"], pages: 118, format: "Brochura" },
  "codigo-sagrado-dentes": { author: "Letícia Kuchockowolec Baccin", description: "Uma leitura simbólica dos dentes a partir da Psicogenealogia, da Cabalá e da Decodificação Dental.", themes: ["psicogenealogia", "espiritualidade"], format: "Brochura", year: 2026 },
  "tecendo-vida-crianca": { description: "Contos ilustrados para conversar com crianças sobre os vínculos familiares e as histórias que passam de geração em geração.", themes: ["infancia-gestacao", "memoria-familia"], editor: "Letícia Kuchockowolec Baccin", format: "Brochura", year: 2025 },
  "fe-com-le": { author: "Letícia Kuchockowolec Baccin", description: "Reflexões que aproximam Psicogenealogia e espiritualidade para pensar os vínculos familiares e o propósito de vida.", themes: ["espiritualidade", "memoria-familia"], pages: 116, format: "Brochura" },
  "caminho-individual": { author: "Denilson Baccin e Letícia Kuchockowolec Baccin", description: "A caminhada de Letícia e Denilson a Santiago de Compostela inspira reflexões sobre perdas, relacionamentos e mudanças de carreira.", themes: ["autoconhecimento", "relacoes-trabalho"], pages: 208, year: 2025 },
  "livro-da-vida-pb": { author: "Letícia Kuchockowolec Baccin", description: "Um livro para registrar memórias, relações e acontecimentos importantes da história familiar, na edição em preto e branco.", themes: ["memoria-familia"], format: "Livro físico", variation: "Preto e branco" },
  "livro-da-vida-colorido": { author: "Letícia Kuchockowolec Baccin", description: "Um livro para registrar memórias e reconhecer conexões entre gerações da família.", themes: ["memoria-familia", "psicogenealogia"], pages: 168, format: "Capa comum", edition: "1ª edição", variation: "Colorido" },
  "tecendo-vida-organizacoes": { author: "Letícia Kuchockowolec Baccin e coautores", description: "Uma coletânea com reflexões e atividades sobre relações humanas e mudança no trabalho.", themes: ["relacoes-trabalho"], pages: 355, format: "Capa comum", edition: "1ª edição" },
  "ato-simbolico": { author: "Ninete Rocha", description: "Uma reflexão sobre gestos simbólicos e sua relação com memória familiar e espiritualidade.", themes: ["psicogenealogia", "espiritualidade"], pages: 213, format: "Capa dura" },
  "sentido-gestacional": { author: "Letícia Kuchockowolec Baccin", description: "Apresenta o Projeto Sentido Gestacional e propõe perguntas para explorar a própria história desde a gestação.", themes: ["infancia-gestacao", "psicogenealogia"], pages: 344, format: "Capa comum", edition: "1ª edição" },
  "raizes-do-nome": { author: "Letícia Kuchockowolec Baccin", description: "Explora o simbolismo dos nomes e seu lugar na história da família pela Psicogenealogia e pela Cabalá.", themes: ["memoria-familia", "espiritualidade"], pages: 264, format: "Capa dura", edition: "1ª edição" },
  "alfabeto-divino": { description: "Um baralho com letras hebraicas e perguntas de reflexão sobre nomes e histórias familiares.", themes: ["espiritualidade", "memoria-familia"], publisher: "Instituto Liz", format: "Baralho físico" },
  "manual-psicogenealogia": { author: "Letícia Kuchockowolec Baccin", description: "Apresenta conceitos da Psicogenealogia, como repetições, vínculos e lealdades entre gerações.", themes: ["psicogenealogia", "memoria-familia"], pages: 285, format: "Capa dura", edition: "1ª edição" },
};
