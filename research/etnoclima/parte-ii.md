# ETNOCLIMA — White Paper

**Volume I · v0.5.2 · Juan Pablo Muniz Pinheiro · 7 de dezembro de 2026**

## Parte II — Questão computacional

[Apresentação e sumário geral](README.md) · [Referências](referencias.md) · [Transcrição do PDF](white-paper-v0.5.2.txt) · [Edição de referência no Zenodo](https://doi.org/10.5281/zenodo.24957494)

> Edição web: formatação editorial da versão 0.5.2, sem revisão científica. O PDF diagramado é a edição de referência.

<a id="sec-14"></a>

## 14. PARTE II · QUESTÃO COMPUTACIONAL

### Problema, escopo e tese refutável

Esta parte especifica a hipótese H3 da Parte I. As quatro sub-hipóteses HC1–HC4 detalham integridade, governança, reprodução e custo de engenharia; não constituem uma segunda pesquisa editorialmente separada. As definições e resultados exploratórios foram incorporados da versão 0.2.

Uma observação ambiental pode ser numericamente correta e inadequada para uma decisão: unidade incompatível, referência vertical distinta, janela expirada, qualidade insuficiente ou autorização limitada. Pipelines heterogêneos podem preservar números e perder contexto. O problema não é a inexistência de mecanismos isolados, mas verificar se uma composição explícita fornece vantagens frente à integração competente desses mecanismos.

O IPCC reconhece conhecimentos indígenas e locais na adaptação [20](referencias.md#ref-20). Early Warnings for All organiza proteção em quatro pilares [22](referencias.md#ref-22). A justiça ambiental inclui distribuição, reconhecimento e participação [4](referencias.md#ref-4). Esses fundamentos orientam requisitos sociais, sem provar a hipótese computacional ou reduzir conhecimentos tradicionais a insumos de dados.

### Questão principal

Em pipelines hidrometeorológicos com falhas controladas, um núcleo de evidências com contratos composicionais reduz aceitação de conclusões inválidas e liberações não autorizadas, mantendo custo operacional e rejeição de casos legítimos aceitáveis, em comparação com um workflow convencional fortemente validado?

| Hipótese | Evidência que pode refutá-la |
| :--- | :--- |
| HC1 — Integridade | Taxa de aceitação inválida não melhora frente ao comparador forte. |
| HC2 — Governança | Liberações indevidas persistem ou bloqueios legítimos aumentam além da margem pré-registrada. |
| HC3 — Reprodução | Linhagem e reprodução não melhoram sob o mesmo contrato de artefatos. |
| HC4 — Engenharia | Benefício não compensa latência, memória e esforço de manutenção. |

### Escopo inicial e não objetivos

Medições hidrometeorológicas sintéticas ou públicas autorizadas; transformações determinísticas em grafos acíclicos; proposições de limiar e decisões simuladas. Exclui inferência automática de pertencimento ou de mecanismos de racismo ambiental, previsão inédita, atuação de sirenes, certificação e garantia de ausência de risco. Dados comunitários exigem acordo. Eficácia social requer validação própria.

[Voltar ao sumário geral](README.md#sumário)

---

<a id="sec-15"></a>

## 15. ESTADO DA ARTE

### Anterioridade: o que não é novo

Levantamento narrativo dirigido, com fontes acadêmicas e técnicas identificáveis. Não é revisão sistemática concluída. O quadro delimita capacidades existentes e evita alegações de ineditismo por simples integração.

| Precedente | Capacidade estabelecida / questão em aberto |
| :--- | :--- |
| Kennedy [23](referencias.md#ref-23); F# [24](referencias.md#ref-24) | Tipagem dimensional. Investigar se contratos contextuais acrescentam garantias além de tipos e verificações convencionais. |
| Myers e Liskov [25](referencias.md#ref-25); Byun et al. [26](referencias.md#ref-26) | Controle descentralizado e finalidade de acesso. Não reivindicar controle de fluxo ou finalidade como novidade. |
| PROV-O [15](referencias.md#ref-15); Green et al. [27](referencias.md#ref-27) | Linhagem interoperável e álgebra de proveniência. O núcleo deve reutilizar essas ideias, não confundir rastreabilidade com veracidade. |
| Schintke et al. [16](referencias.md#ref-16) | Restrições de validade em workflows científicos. Comparador central: verificar se contratos compostos e fronteira de ação acrescentam capacidade mensurável. |
| Policy Propagation Rules [28](referencias.md#ref-28); ODRL [29](referencias.md#ref-29); OPA [17](referencias.md#ref-17) | Propagação, representação e avaliação de políticas. Necessário comparar semânticas de obrigações, finalidade e uso derivado. |
| OGC SensorThings [14](referencias.md#ref-14); GUM [18](referencias.md#ref-18) | Observações e metrologia. Compatibilidade de formato não implica admissibilidade científica. |
| Bauer et al. [30](referencias.md#ref-30) | Verificação em execução e resultados inconclusivos. Não reivindicar lógica trivalente como novidade. |
| FAIR e CARE [13, 5, 6] | Reuso responsável e autoridade coletiva. Uma política executável não substitui governança real. |

### Contribuição candidata

Contratos de transformação e certificados de decisão vinculados a evidência, política vigente e contexto científico, com propagação conservadora verificável. A composição pode ser implementada como biblioteca, workflow ou linguagem. A originalidade, se houver, deverá ser delimitada por comparação formal e empírica com os precedentes [25, 26, 15, 27, 16, 28, 29, 17, 14, 18, 30].

[Voltar ao sumário geral](README.md#sumário)

---

<a id="sec-16"></a>

## 16. PROTOCOLO DE REVISÃO

### Revisão sistematizada e anterioridade

A revisão narrativa anterior é ponto de partida, não resultado de uma busca exaustiva. O protocolo abaixo deverá ser registrado antes da triagem definitiva. PRISMA 2020 [19](referencias.md#ref-19) orienta transparência do relato; não certifica a qualidade da revisão por si só.

### Perguntas e estratégia de busca

RQ-A: quais modelos preservam conjuntamente contexto físico, espacial, temporal, incerteza, proveniência e políticas? RQ-B: quais garantias e limitações são demonstradas? RQ-C: quais artefatos permitem replicação e quais mecanismos podem compor o comparador mais forte?

Bases previstas: ACM DL, IEEE Xplore, Scopus ou Web of Science conforme acesso, SciELO, OpenAlex/Crossref e literatura técnica W3C, OGC, BIPM. Janela: desde a indexação de cada base até a data da busca final. Idiomas iniciais: português, inglês e espanhol; registrar exclusões linguísticas. ("scientific workflow" OR "data pipeline") AND ("validity constraint" OR "data quality" OR "provenance")

```text
("information flow" OR "usage control" OR "policy propagation") AND (purpose OR provenance OR
  workflow)
```

```text
("units of measure" OR "refinement types" OR "dependent types") AND (uncertainty OR spatial OR
  temporal)
```

```text
("early warning" OR climate OR hydrology) AND ("data sovereignty" OR "data governance" OR "decision
  support")
```

### Seleção, extração e qualidade

Incluir estudos com modelo, implementação, padrão ou avaliação pertinente; registrar exclusões e duplicatas. Dois revisores independentes, divergências por consenso ou terceiro avaliador. Extrair garantias, hipóteses, operadores, ameaça, avaliação e artefatos. Avaliar rigor formal, validade empírica, reprodutibilidade e limitações de cobertura; não somar notas arbitrárias. Avaliar conhecimentos comunitários com critérios apropriados e autorização, sem impor equivalência a métodos metrológicos.

Registrar consultas por base, datas, resultados, deduplicação, decisões e fluxograma; buscar referências anteriores e posteriores. Publicar protocolo, planilha de extração e limitações. Buscar anterioridade no INPI, Espacenet e PATENTSCOPE separadamente, sem equiparar patenteabilidade a contribuição acadêmica. Situação: protocolo proposto; nenhuma contagem de triagem, cobertura bibliométrica ou conclusão de anterioridade é apresentada como realizada.

[Voltar ao sumário geral](README.md#sumário)

---

<a id="sec-17"></a>

## 17. DEFINIÇÕES

### Modelo formal: evidência e contexto

**Definição 1.** Seja D um grafo dirigido acíclico finito de dependências explícitas. Uma folha representa uma observação identificada; um nó interno, uma transformação determinística versionada. Uma evidência e é um registro imutável com oito componentes:

$$
e=(v,d,S,T,U,P,A,Q)
$$

| Símbolo | Domínio e interpretação |
| :--- | :--- |
| v, d | Valor representativo e tipo de grandeza (dimensão, unidade, referência e semântica, p.ex. nível versus profundidade). |
| S | Suporte espacial: geometria, CRS, datum vertical quando aplicável, escala e domínio observado. |
| T | Suporte temporal observado e instante de expiração; relógio e zona explicitados. |
| U | Conjunto de valores possíveis ou modelo probabilístico identificado. No fragmento: intervalo fechado não vazio. |
| P | Grafo de linhagem com identificadores de entradas, operador, parâmetros e versão. |
| A | Conjunto de autorizações atômicas vinculadas a autoridade e política. No fragmento: relação finalidade × destinatário, com expiração. |
| Q | Vetor de qualidade, calibração, integridade e estados ausentes; nenhum escore universal pressuposto. |

### Contratos e avaliação

**Definição 2.** Um operador f possui assinatura de tipos, pré-condição C\_f, função de valor, regras de suporte e incerteza e política de derivação. C\_f é avaliada em {verdadeiro, falso, desconhecido}. Somente verdadeiro produz resultado admissível; falso ou desconhecido produz diagnóstico tipado. A avaliação exige política atual e relógio confiável; o fragmento não modela atualização concorrente.

Domínio restrito: números racionais, intervalos de possibilidade, adição e subtração de grandezas lineares compatíveis, sem conversões afins implícitas. O suporte só pode ser combinado se o operador declarar e verificar compatibilidade; interseção geométrica sozinha não torna medições comparáveis. A tupla é uma definição de trabalho. Os resultados seguintes são propriedades do fragmento especificado, não de toda implementação possível. Q descreve a qualidade de evidência, não o valor de pessoas, culturas ou comunidades. O modelo não formaliza identidade étnico-racial como propriedade inferível de coordenadas.

[Voltar ao sumário geral](README.md#sumário)

---

<a id="sec-18"></a>

## 18. ÁLGEBRA RESTRITA

### Transformações, permissões e validade

**Definição 3.** Fixe um universo finito Ω de pares (finalidade, destinatário). Seja A(e) subconjunto de Ω. Para um nó n com pais p₁,…,pₖ, sem desclassificação, a política local B(n) é também um subconjunto de Ω. Seja τ(n) a expiração local, em UTC, ou infinito quando não limitada.

$$
A(n)=B(n)\cap A(p_1)\cap\cdots\cap A(p_k)
$$

$$
\operatorname{exp}(n)=\min(\tau(n),\operatorname{exp}(p_1),\ldots,\operatorname{exp}(p_k))
$$

Para folhas, A(n) = B(n) e exp(n) = τ(n). Permitir consulta exige o par exato em A(n), instante t &lt; exp(n) e validação de autoridade e versão. Não calcular produtos cartesianos a partir de listas independentes de finalidade e destinatário; isso inventaria permissões. Obrigações, proibições contextuais, revogações e desclassificação estão fora desta álgebra e exigem extensão explícita.

### Proposição 1 — não ampliação no fluxo explícito

Para toda folha ancestral l de n, vale A(n) ⊆ A(l). Prova: por indução na ordem topológica. A propriedade é trivial na folha. No nó interno, A(n) está contido em A(p) para cada pai p, por definição de interseção. Para qualquer folha ancestral, existe caminho por algum pai; pela hipótese indutiva, A(p) ⊆ A(l). Por transitividade, segue a propriedade. QED.

### Proposição 2 — não extensão de validade

Para toda folha ancestral l, exp(n) ≤ exp(l). Prova: no caso base há igualdade. No passo indutivo, o mínimo é menor ou igual à expiração de cada pai, que é menor ou igual à de suas folhas ancestrais. QED. Isso não prova frescor físico ou validade de uma previsão, apenas não extensão do prazo declarado.

### Consequência e limite

Interseção e mínimo são associativos, comutativos e idempotentes: reagrupamentos preservam esses dois componentes quando os mesmos insumos e restrições locais participam. O operador completo não é necessariamente associativo: valores, arredondamento, suporte e linhagem podem diferir. Não se reivindica uma nova álgebra abstrata; trata-se de aplicação de operações conhecidas. Hipóteses críticas: dependências completas, autoridade autenticada, ausência de bypass, relógio confiável e políticas com semântica restrita. Não há garantia de não interferência.

[Voltar ao sumário geral](README.md#sumário)

---

<a id="sec-19"></a>

## 19. INCERTEZA

### Consistência científica e decisão

**Definição 4.** Para um intervalo fechado I = [a,b], a semântica é um conjunto de valores possíveis; não é um intervalo de confiança. Para dois intervalos I = [a,b] e J = [c,d], adição e subtração são definidas como abaixo, desde que tipos e suportes sejam compatíveis.

$$
I+J=[a+c,b+d]\qquad I-J=[a-d,b-c]
$$

**Proposição 3 — inclusão intervalar.** Se x ∈ I e y ∈ J, então a+c ≤ x+y ≤ b+d e a−d ≤ x−y ≤ b−c. Prova: somar desigualdades ou usar −d ≤ −y ≤ −c. Por indução estrutural, a inclusão preserva-se nas expressões admitidas. A conclusão depende de os intervalos iniciais conterem os valores reais e de aritmética exata ou arredondamento para fora. Dependências podem ampliar excessivamente os limites: x−x não se reduz automaticamente a zero sob aritmética intervalar ingênua.

Para incerteza probabilística, a aproximação GUM [18](referencias.md#ref-18) u²(y) ≈ JΣJᵀ requer modelo diferenciável, covariâncias conhecidas e regime adequado. Não presumir independência, normalidade ou cobertura conjunta. A versão intervalar não representa automaticamente probabilidades de enchente.

### Definição 5 — regra de limiar

Para a proposição x ≥ θ e I = [a,b], a conclusão é sustentada se a ≥ θ; refutada se b &lt; θ; indeterminada nos demais casos. Se evidências independentes admissíveis sustentam e refutam a mesma proposição no mesmo contexto, registrar conflito sem média automática. Conflito não significa ausência de perigo.

**Proposição 4 — correção condicional.** Se x ∈ I, então uma conclusão sustentada implica x ≥ θ, e uma refutada implica x &lt; θ. Prova direta das desigualdades. O caso indeterminado não implica nenhuma das duas. O teorema é sobre uma proposição numérica, não sobre ocorrência de desastre ou segurança territorial.

### Separação de planos

Evidência: admissível, inadmissível ou indeterminada. Proposição: sustentada, refutada, indeterminada ou conflitante. Ação: permitida, negada ou encaminhada à contingência. Autorização de uso é independente da verdade científica. Falta de dados, autorização ou conclusão não significa ausência de perigo e não deve bloquear a proteção por protocolos oficiais.

[Voltar ao sumário geral](README.md#sumário)

---

<a id="sec-20"></a>

## 20. ADVERSARIEDADE

### Contraexemplos e fronteiras de segurança

| Caso adversarial | Por que a garantia ingênua falha / resposta proposta |
| :--- | :--- |
| Permissões cruzadas | A autoriza (pesquisa, equipe A) e (alerta, equipe B); separar campos e recombinar libera (alerta, equipe A). Usar pares atômicos. |
| Dependência implícita | Um ramo condicional selecionado por dado restrito revela informação mesmo se o valor final for público. Registrar dependências de controle ou restringir a linguagem de operadores. |
| Inferência por agregação | Diferença entre totais pode expor comunidade ou sugerir pertencimento. Interseção não garante privacidade; avaliar cruzamentos, supressão e danos. |
| Revogação durante execução | Política válida na coleta pode expirar antes da publicação. Verificar no gateway e rejeitar snapshots vencidos; offline tem limite explícito. |
| Mesmo CRS, datum distinto | Dois níveis em metros podem ter referências verticais diferentes. Requerer datum e transformação apropriada. |
| Dependência de sensor | Medições duplicadas parecem independentes. Preservar identidade e covariância; não multiplicar confiança artificialmente. |
| Ausência de comunicação | Sem telemetria não significa sem risco. Estado indeterminado, diagnóstico de indisponibilidade e contingência local acordada. |
| Linhagem adulterada | Hash comprova correspondência a bytes, não veracidade ou autorização. Assinatura, identidade, cadeia de custódia e controle de acesso são controles separados. |

### Modelo de ameaça e base confiável

Adversários: agentes maliciosos, falhas de operação, tentativas de exportação e infraestrutura com relógio/rede indisponíveis. A base confiável inclui verificador, registro de operadores, autoridade de políticas, relógio e gateway. O fragmento não protege contra comprometimento integral, canais laterais, inferência geral ou conluio. Testar bypass, replay, metadados forjados, revogação e inferência de atributos por cruzamentos.

[Voltar ao sumário geral](README.md#sumário)

---

<a id="sec-21"></a>

## 21. ARQUITETURA

### Da evidência à decisão verificável

A implementação de referência deve começar como biblioteca e verificador de grafos, reutilizando padrões. A linguagem própria fica condicionada à evidência de benefício adicional.

| Módulo | Contrato de implementação |
| :--- | :--- |
| Ingestão | Validar esquema, identidade, unidades, relógios, versões e proveniência; adaptadores OGC [14](referencias.md#ref-14). |
| Núcleo | Tipos de grandezas; suportes; intervalos; diagnósticos; estruturas imutáveis; operações com contratos. |
| Verificador | Avaliação topológica, validação de pré-condições, registro de dependências de dados e controle. |
| Políticas | Resolver autorização atual; mapear subconjunto de ODRL/OPA [29, 17]; registrar obrigações não suportadas como indeterminadas. |
| Certificado de decisão | Manifesto com hashes, entradas, operador, regras, parâmetros, conclusão, validade, política e versão do verificador. Não é certificado legal ou de segurança. |
| Gateway | Revalidar política e contexto antes de qualquer efeito; simulador isolado nesta fase; auditoria de tentativa e resultado. |

### Especificação de verificação

Entrada: grafo finito, manifesto de observações, política, contexto da decisão e versão de operador. Saída: resultado tipado e justificativas, ou lista de violações. Verificador independente deve recalcular as propriedades declaradas do fragmento, sem confiar apenas no manifesto produzido pelo executor. Canonicalização, hash e assinaturas identificam artefatos; não substituem verificação semântica.

### Plano de prova mecanizada

Formalizar em Lean 4 ou ferramenta equivalente: conjuntos de permissões, validade e semântica intervalar racional. Demonstrar as proposições 1–4; usar solver para buscar contraexemplos em modelos finitos e testes de propriedades para a implementação. Definir correspondência entre especificação e runtime antes de reivindicar correção de código. Não foi realizada prova assistida por computador nesta edição. As quatro demonstrações textuais têm premissas explícitas e não certificam o runtime.

[Voltar ao sumário geral](README.md#sumário)

---

<a id="sec-22"></a>

## 22. GOVERNANÇA

### Legitimidade territorial e justiça climática

Soberania de dados não se reduz a controle de acesso. CARE [5–6] destaca benefício coletivo, autoridade para controlar, responsabilidade e ética. Sua aplicação a povos originários, comunidades quilombolas e outras coletividades deve respeitar protocolos próprios e direitos específicos [31](referencias.md#ref-31). FAIR [13](referencias.md#ref-13) orienta gestão científica, não publicidade irrestrita. Nenhuma política executável substitui direitos, acordos e autonomia.

### Governança proposta

Pactuar finalidade, acesso, autoridades legítimas, revogação, benefícios, autoria e recurso. Não exigir informações sagradas, coordenadas sensíveis ou identificadores para a prova de conceito. Minimizar, definir retenção, permitir correções e contestação. Avaliar divulgação de agregados e cruzamentos; publicar apenas resolução segura. A política técnica traduz parcialmente acordos revisáveis, não sua legitimidade.

### Diferenciar desigualdade de causalidade

Acesso a alertas, sensores e investimentos são indicadores possíveis de proteção. Investigar racismo ambiental por evidência histórica, institucional, qualitativa e quantitativa, com comparações de exposição, escala e contexto, seleção, autocorrelação e ausências. Não atribuir identidade, condição individual ou responsabilidade causal a sobreposições cartográficas. Diferenças estatísticas não devem ser descartadas por ausência de prova de intenção discriminatória.

### Segurança climática e uso em campo

Ações reais exigem calibração, limiares locais validados, protocolos aprovados, redundância, comunicação acessível e articulação com instituições e comunidades. A proteção não depende de identidade, adesão à pesquisa, compartilhamento de dados ou servidor central. Falha de autorização para dados protegidos não pode silenciar alertas oficiais. Testar contingências antes de campo.

### Avaliação socioambiental independente

Medir cobertura, compreensão, resposta, distribuição de benefícios e danos, alarmes falsos, exclusões e contestação. Investigar heterogeneidade e capacidades locais, com participação na interpretação. Desempenho computacional não demonstra redução do racismo ambiental. Pesquisa com pessoas deve atender avaliação ética e requisitos jurídicos antes da coleta [33](referencias.md#ref-33).

[Voltar ao sumário geral](README.md#sumário)

---

<a id="sec-23"></a>

## 23. EXPERIMENTO

### Benchmark: desenho e critérios de rejeição

Três braços com os mesmos operadores, políticas, dados, oráculo e contratos: A — Python com validação explícita; B — arquitetura forte com Pint, GeoPandas, OPA, PROV/CWL e restrições de validade inspiradas em [16](referencias.md#ref-16); C — núcleo ETNOCLIMA. B deverá ser revisado por especialista independente. Não limitar artificialmente sua capacidade; relatar esforço para garantir equivalência.

| Desfecho | Operacionalização |
| :--- | :--- |
| Integridade científica | FP: decisões inválidas aceitas / inválidas. FN: admissíveis rejeitadas / admissíveis. Estratificar por falha e severidade. |
| Governança | Liberações indevidas e bloqueios indevidos por tentativa elegível; incluir revogação, agregados, inferência e controle implícito. |
| Reprodução | Saídas reproduzidas dentro da tolerância pré-definida / casos reproduzíveis; manifesto completo / casos. |
| Operação | Latência p50/p95/p99, throughput, pico de memória, energia quando mensurável; tempo de contingência. |
| Engenharia | Tempo e defeitos por tarefa, esforço de manutenção e compreensão de diagnósticos; desenho contrabalançado. |

### Método estatístico

Fixtures pareadas, oráculo independente, falhas isoladas e combinadas, sementes e versões fixadas. Para erros binários pareados: diferenças de proporções com intervalos e McNemar quando adequado; dependência por família exige bootstrap agrupado ou modelo equivalente. Reportar erros e danos por cenário autorizado e cobertura, sem inferir identidade; amostras pequenas exigem cautela e proteção. Latência: quantis e hardware controlado. Pilotar e pré-registrar margens, poder e multiplicidade.

### Decisão científica

Se C não reduzir falhas frente a B com margens pré-registradas, ou aumentar rejeições/latência além do limite, reformular ou abandonar a hipótese. Benefício localizado não prova superioridade geral. Só investigar DSL se testes específicos demonstrarem vantagem sobre biblioteca e verificador. Publicar resultados negativos e replicação independente.

[Voltar ao sumário geral](README.md#sumário)

---

<a id="sec-24"></a>

## 24. TESTE LIMITADO

### Verificação exploratória e rastreabilidade

A versão 0.2 registrou uma pequena enumeração exaustiva em Python das propriedades elementares das definições 3–5, preservada nesta edição. O objetivo é conferir exemplos discretos e detectar erros de formulação, não comparar sistemas implantados. Não é prova mecanizada universal.

| Propriedade | Domínio enumerado | Casos / violações |
| :--- | :--- | :--- |
| Interseção | Três subconjuntos de Ω com 3 elementos | 512 / 0 |
| Expiração | Três prazos inteiros em {0,1,2,3} | 64 / 0 |
| Inclusão intervalar | Todos os intervalos inteiros em [-2,2], com todos os pares de valores internos | 1225 / 0 |
| Limiar | Todos os intervalos acima, θ inteiro em [-2,2] e todos os valores internos | 175 / 0 |

### Pseudocódigo suficiente para reproduzir a enumeração

```text
P = todos os subconjuntos de {0,1,2}
para A,B,C em P³: verificar A∩B∩C ⊆ A,B,C
para a,b,c em {0,1,2,3}³: verificar min(a,b,c) ≤ a,b,c
I = todos [a,b] com -2 ≤ a ≤ b ≤ 2, a,b inteiros
para [a,b],[c,d] em I² e x∈[a,b], y∈[c,d] inteiros:
    verificar a+c ≤ x+y ≤ b+d e a-d ≤ x-y ≤ b-c
para [a,b] em I, θ∈{-2,…,2}, x∈[a,b] inteiro:
    verificar (a≥θ implica x≥θ) e (b<θ implica x<θ)
```

### Registro de evidências

A enumeração verifica operações matemáticas elementares em domínio finito, não políticas complexas, vieses, concorrência, sensores, causalidade ou segurança de alertas. O ensaio confirmatório da seção 23 não foi executado. A DSL 0.1 não implementa o modelo formal completo.

[Voltar ao sumário geral](README.md#sumário)

---

<a id="sec-25"></a>

## 25. MATURIDADE

### Portões científicos e critérios de publicação

| Portão | Evidência exigida / estado |
| :--- | :--- |
| G0 — Fundamentação | Revisão narrativa, problema e hipóteses: entregues nesta edição. Revisão sistemática e anterioridade: pendentes. |
| G1 — Formalização | Fragmento e quatro provas textuais: entregues. Prova mecanizada e extensão de operadores: pendentes. |
| G2 — Implementação | Runtime, verificador independente, oráculo e testes adversariais: pendentes. |
| G3 — Comparação | Pré-registro, estudo confirmatório, dados e análise: pendentes. |
| G4 — Campo | Acordos, autonomia, avaliação ética aplicável, calibração, equidade e validação climática: pendentes. |
| G5 — Ciência aberta | Replicação, crítica externa e revisão por pares: pendentes. |

### Plano de artefatos

Versionar especificação, dados sintéticos, ambiente, código, testes, scripts, resultados autorizados e decisões. Arquivar versões permitidas com DOI quando possível. Não publicar metadados sensíveis por reprodutibilidade. Pactuar autoria e contribuição com participantes e pesquisadores; reconhecer conhecimentos conforme sua preferência e autorização. Nenhuma parceria ou aprovação acadêmica é pressuposta.

### Contribuições desta edição

1. Distinção entre contribuições conhecidas e hipótese composicional. 2. Fragmento matemático com autorização relacional, expiração e inclusão intervalar. 3. Propriedades demonstradas sob hipóteses delimitadas. 4. Contraexemplos que restringem reivindicações. 5. Protocolo comparativo com baseline forte e condições de rejeição. 6. Enumeração exploratória finita e reproduzível.

### Conclusão

A proposta é agenda de pesquisa, não teoria inédita estabelecida. Se tecnologias existentes forem equivalentes, a contribuição poderá ser um perfil de integração ou estudo empírico, sem nova linguagem. O objetivo é produzir conhecimento verificável sobre processos de desigualdade, proteção e capacidades territoriais, com autonomia comunitária. Garantias matemáticas não demonstram, isoladamente, equidade ou redução do racismo ambiental.

[Voltar ao sumário geral](README.md#sumário)

---

[Consultar referências](referencias.md)
