interface Translation {
  title: string
  subtitle: string
  description: string
  posts: string
  tags: string
  about: string
  portfolio: string
  tagsDescription: string
  toc: string
  search: string
  searchPlaceholder: string
  searchEmpty: string
  searchInitial: string
  searchLoading: string
  searchResults: string
  searchNoResults: string
  searchUnavailable: string
  searchClose: string
}

export const ui: Record<'en' | 'pt', Translation> = {
  en: {
    title: 'Thiago Colman',
    subtitle: 'Notes on software, learning, and everyday life',
    description:
      'Thiago Colman\'s personal blog about software engineering, AI, books, learning, faith, and the everyday questions that connect them.',
    posts: 'Posts',
    tags: 'Tags',
    about: 'About',
    portfolio: 'Portfolio',
    tagsDescription:
      'Browse the archive by topic, from software engineering and AI to books, learning, faith, and personal reflections.',
    toc: 'Table of Contents',
    search: 'Search',
    searchPlaceholder: 'Search essays and notes',
    searchEmpty: 'Type a term to search the archive.',
    searchInitial: 'Search across every indexed article in English.',
    searchLoading: 'Searching...',
    searchResults: 'results',
    searchNoResults: 'No results found.',
    searchUnavailable: 'Search is available after the static index is generated.',
    searchClose: 'Close search',
  },
  pt: {
    title: 'Thiago Colman',
    subtitle: 'Notas sobre software, aprendizado e vida cotidiana',
    description:
      'Blog pessoal de Thiago Colman sobre engenharia de software, inteligência artificial, livros, aprendizado, fé e reflexões sobre o cotidiano.',
    posts: 'Artigos',
    tags: 'Tags',
    about: 'Sobre',
    portfolio: 'Portfólio',
    tagsDescription:
      'Explore o arquivo por assunto: engenharia de software, inteligência artificial, livros, aprendizado, fé e reflexões pessoais.',
    toc: 'Sumário',
    search: 'Busca',
    searchPlaceholder: 'Buscar artigos e notas',
    searchEmpty: 'Digite um termo para buscar no arquivo.',
    searchInitial: 'Busque em todos os artigos indexados em português.',
    searchLoading: 'Buscando...',
    searchResults: 'resultados',
    searchNoResults: 'Nenhum resultado encontrado.',
    searchUnavailable: 'A busca fica disponível depois que o índice estático é gerado.',
    searchClose: 'Fechar busca',
  },
}
