# Persistência local

A biblioteca atual é armazenada como snapshot integral no registro `settings/library` do IndexedDB `charcutaria-nacl`. As stores recipes e batches estão reservadas para futura normalização. O primeiro acesso importa a biblioteca legada do mesmo origin; não remove a chave LocalStorage. Dados de arquivos HTML locais ou outros domínios precisam ser exportados e importados manualmente.

A revisão é conferida dentro de transação readwrite para evitar sobrescrita silenciosa entre abas. Em conflito, exporte a biblioteca em memória antes de recarregar. O backup JSON existente cobre a biblioteca de receitas e lotes, não todo o banco.

Testes pendentes: migração com registros antigos, restauração, duas abas, quota, modo offline e recarga. Não publicar dados privados no GitHub.
