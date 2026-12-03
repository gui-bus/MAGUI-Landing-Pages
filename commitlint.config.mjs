const englishVerbs = new Set([
  'add', 'adjust', 'align', 'allow', 'animate', 'apply', 'avoid', 'bump',
  'cache', 'change', 'check', 'clean', 'configure', 'connect', 'correct',
  'create', 'deduplicate', 'defer', 'disable', 'document', 'enable',
  'enforce', 'ensure', 'exclude', 'expand', 'extract', 'fix', 'handle',
  'hide', 'implement', 'improve', 'include', 'initialize', 'install',
  'integrate', 'keep', 'limit', 'make', 'migrate', 'move', 'normalize',
  'optimize', 'pin', 'polish', 'prepare', 'preserve', 'prevent', 'publish',
  'reduce', 'refactor', 'release', 'remove', 'rename', 'reorder', 'replace',
  'reset', 'resolve', 'restore', 'restrict', 'revert', 'rewrite', 'run',
  'secure', 'set', 'simplify', 'skip', 'sort', 'split', 'standardize',
  'style', 'support', 'sync', 'test', 'translate', 'update', 'upgrade',
  'use', 'validate', 'verify', 'wrap',
]);

// Language heuristics complement the mandatory English imperative verb.
// Brand names may contain accents, so non-ASCII text alone is not rejected.
const portugueseWords = /\b(?:adiciona|adicionar|adicionado|atualiza|atualizar|corrige|corrigir|melhora|melhorar|remover|altera|alterar|ajusta|ajustar|para|com|uma|novo|nova|projeto|projetos|imobiliario|pagina|paginas|inicio|conteudo|alteracoes|correcao|tambem|nao)\b/i;

export default {
  extends: ['@commitlint/config-conventional'],
  defaultIgnores: false,
  plugins: [{
    rules: {
      'english-message': ({ subject, body, footer }) => {
        const firstWord = subject?.split(/\s+/)[0];
        const text = [subject, body, footer].filter(Boolean).join('\n')
          .replace(/https?:\/\/\S+/g, '')
          .normalize('NFD').replace(/\p{M}/gu, '');
        return [
          englishVerbs.has(firstWord) && !portugueseWords.test(text),
          'Write the entire commit message in English and start the subject with a lowercase imperative verb (e.g. add, fix, update).',
        ];
      },
    },
  }],
  rules: {
    'english-message': [2, 'always'],
    'header-max-length': [2, 'always', 100],
  },
};
