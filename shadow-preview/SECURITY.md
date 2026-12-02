# Shadow — contrato de isolamento e critérios de liberação

Estado: especificação; não implantado. Firestore permanece deny-all.

## Fronteiras
- Projeto Firebase exclusivo: rai-shadow-d32b5.
- Origem web exclusiva, sem cookies, service worker ou armazenamento compartilhado com Connect.
- Nenhum SDK, endpoint, token, contato ou fallback do Supabase Connect.
- Autenticação Firebase com email verificado; PIN local adicional, nunca autorização de servidor.
- Sem notificações, analytics ou importação de agenda.

## Modelo proposto
- shadow_users/{uid}: perfil privado, leitura e escrita somente pelo titular.
- shadow_invites/{id}: convite aleatório de alta entropia, destinatário vinculado, validade, uso único; aceitação atômica.
- shadow_conversations/{id}: exatamente dois UIDs distintos, participantes imutáveis, criação somente mediante convite aceito.
- shadow_conversations/{id}/messages/{id}: remetente autenticado participante; conteúdo cifrado, nonce e versão de protocolo; sem alteração do remetente.
- Contatos derivados de convites aceitos; nenhuma listagem pública de perfis.
- Criptografia de ponta a ponta requer protocolo revisado, autenticação de chaves e testes; não improvisar criptografia.

## Testes obrigatórios antes de publicar
1. Usuário anônimo: todas as operações negadas.
2. Usuário autenticado não participante: leitura, consulta e escrita negadas.
3. Participante: somente sua conversa; falsificação de remetente negada.
4. Convite expirado, reutilizado ou destinado a outro UID: negado.
5. Alteração de participantes: negada.
6. Token Connect ou projeto Firebase diferente: negado.
7. Mesmo email nos dois serviços: nenhum contato ou mensagem cruzada.
8. Rede indisponível: nenhuma tentativa de fallback.
9. Bloqueio ao sair: listeners cancelados e conteúdo removido da interface.
10. Realtime Database não utilizado: leitura e escrita públicas negadas.
11. Testes de regras em emulador e teste integrado com duas contas Shadow e uma conta externa.
12. Verificar ausência de conteúdo em texto claro no banco, logs e cache.

Não liberar dados reais até aprovação dos testes. Não alterar Connect.
