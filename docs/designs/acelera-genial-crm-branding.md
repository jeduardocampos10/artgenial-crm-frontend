# Atualização de marca — Acelera Genial CRM

## Objetivo

Atualizar a identidade visual e textual do frontend do CRM em homologação para **Acelera Genial CRM**, preservando o comportamento funcional atual.

## Escopo desta branch

- Trocar o ativo de marca visível pelo avatar oficial enviado pelo responsável da marca.
- Atualizar logotipo de login, barra lateral, ícones de canais gerenciados, widget e notificações do navegador.
- Atualizar favicon, título, descrição, nome da aplicação e cor do navegador.
- Atualizar textos de marca nos idiomas `pt` e `pt-BR`.

## Fora de escopo desta branch

- DNS, certificado, domínio, proxy, CORS ou redirecionamento.
- Deploy, restart, migração, alteração de banco, webhook ou credencial.
- Produção e `main`.
- Alteração de mensagens históricas, dados de clientes ou configuração de tenant.

## Endereço canônico desejado

`crm.aceleragenial.com.br`

A ativação desse endereço é uma operação de homologação separada: requer inventário do domínio atual, configuração versionada/revisada, domínio no provedor de deploy, DNS e validação de TLS, login, API, WebSocket e callback OAuth. Ela não será executada nesta branch nem sem confirmação fresca específica.

## Fluxo de validação

1. Build e lint do frontend.
2. Verificar que o bundle referencia somente os novos ativos de marca nas superfícies alteradas.
3. Smoke visual local das rotas de autenticação, layout e widget quando a execução local estiver disponível.
4. Review do diff e QA antes de qualquer deploy em homologação.

## Rollback

Reverter o commit da branch de feature restaura os ativos e textos anteriores. A configuração de domínio permanece intocada nesta fase.
