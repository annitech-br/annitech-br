# AnnITech | Diretrizes públicas de engenharia

**Versão 0.1 — proposta inicial**

Estas diretrizes orientam novos projetos. Não constituem declaração de certificação, auditoria concluída ou conformidade de sistemas existentes.

## Arquitetura

- Documentar contexto, requisitos e decisões relevantes em ADRs.
- Definir contratos de API, isolamento de ambientes e limites de responsabilidade.
- Para sistemas multiempresa, validar autorização e isolamento no servidor, não apenas na interface.
- Preferir integração por contratos versionados e componentes reutilizáveis.
- Registrar dependências, custos e alternativas antes de introduzir serviços externos.

## Ciclo de desenvolvimento

1. Especificação e critérios de aceite.
2. Mudanças pequenas, rastreáveis e revisáveis.
3. Testes unitários, integração, autorização e regressão conforme risco.
4. Revisão de segurança, acessibilidade e impacto operacional.
5. Publicação controlada, monitoramento e plano de reversão.

## Evidências mínimas para releases

- Versão, commit e escopo.
- Resultados reais de testes e limitações conhecidas.
- Migrações e estratégia de recuperação.
- Registro das alterações e responsáveis.

## Referências de trabalho

OWASP ASVS, NIST SSDF, WCAG 2.2, SemVer e práticas de arquitetura documentada. A adoção concreta depende do contexto de cada produto.

## Proteção de ambientes existentes

Não transferir repositórios, chaves, bancos ou integrações de produção sem inventário, autorização, avaliação de impacto e plano de reversão.
