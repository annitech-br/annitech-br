# ETNOCLIMA — White Paper

**Volume I · v0.5.2 · Juan Pablo Muniz Pinheiro · 7 de dezembro de 2026**

## Parte I — Fundamentos socioambientais e tecnológicos

[Apresentação e sumário geral](README.md) · [Referências](referencias.md) · [Transcrição do PDF](white-paper-v0.5.2.txt) · [Edição de referência no Zenodo](https://doi.org/10.5281/zenodo.24957494)

> Edição web: formatação editorial da versão 0.5.2, sem revisão científica. O PDF diagramado é a edição de referência.

<a id="sec-01"></a>

## 01. PROBLEMA E PROPÓSITO

### A questão científica

O problema do ETNOCLIMA envolve tanto eventos climáticos adversos quanto a distribuição desigual da exposição, dos danos, dos recursos de adaptação e da proteção institucional. Investiga-se como processos históricos de racialização, expropriação e exclusão territorial contribuem para essas desigualdades. O IPCC reconhece que desigualdades persistentes, incluindo efeitos do colonialismo, agravam riscos climáticos [1](referencias.md#ref-1). A tecnologia é instrumento de investigação e, simultaneamente, objeto de pesquisa e desenvolvimento próprio.

### Pergunta integradora

Em quais condições a combinação de dados ambientais, demográficos, históricos e comunitários, processados por uma infraestrutura computacional verificável e governada coletivamente, melhora a identificação de desigualdades, a confiabilidade das evidências e a capacidade de resposta territorial, em comparação com métodos e sistemas existentes?

### Objetivos gerais e específicos

Objetivo geral: desenvolver e avaliar uma infraestrutura de ciência e tecnologia para investigar racismo ambiental, injustiças climáticas e desigualdades de proteção territorial, com participação comunitária. Objetivos específicos: (i) caracterizar exposição, vulnerabilidade e proteção; (ii) testar explicações concorrentes para desigualdades; (iii) construir dados interoperáveis e rastreáveis; (iv) investigar métodos computacionais com verificação de contexto; (v) desenvolver protótipos de sensoriamento, aplicações offline e comunicação de risco; (vi) avaliar benefícios, danos e governança.

### Escopo e exclusões

A cobertura nacional é um horizonte, não uma capacidade já disponível. A pesquisa começa com dados sintéticos e fontes públicas cujo uso seja autorizado; pilotos dependerão de pactuação. É vedado inferir identidade étnico-racial, divulgar locais sagrados sem autorização ou produzir acusações automatizadas. O programa não substitui alertas oficiais. Comunidades são sujeitos de direitos e produtoras de conhecimento, com autonomia para decidir se e como participar.

### Estrutura do volume

Parte I (seções 1–13): problema socioambiental, fundamentos, hipóteses, mensuração, arquitetura, dados, IA, hardware, governança e execução. Parte II (seções 14–25): especificação computacional, quatro provas condicionais, contraexemplos, benchmark e verificação finita. Seção 26: bibliografia consolidada.

[Voltar ao sumário geral](README.md#sumário)

---

<a id="sec-02"></a>

## 02. FUNDAMENTOS SOCIOAMBIENTAIS

### Racismo ambiental e justiça climática

O racismo ambiental é investigado como processo estrutural e institucional pelo qual relações racializadas de poder distribuem desigualmente riscos, danos, recursos e poder decisório, inclusive sem intenção discriminatória individual explícita. Sua operacionalização requer evidências das desigualdades e investigação dos mecanismos históricos, econômicos, territoriais e institucionais associados. Bullard [2](referencias.md#ref-2) e a literatura brasileira de justiça ambiental [3](referencias.md#ref-3) fundamentam esse enquadramento. Diferenças descritivas são relevantes, mas não estabelecem, isoladamente, mecanismos causais.

### Quatro dimensões da justiça

| Dimensão | Pergunta operacional |
| :--- | :--- |
| Distributiva | Quem suporta riscos e danos? Quem recebe infraestrutura, proteção e financiamento? |
| Procedimental | Quem define prioridades, participa das decisões e pode contestá-las? |
| Reconhecimento | Quais grupos, identidades, territorialidades e necessidades são reconhecidos? |
| Epistêmica | Quem pode produzir, validar, interpretar e controlar conhecimentos e dados? |

A primeira tríade dialoga com Schlosberg [4](referencias.md#ref-4); a dimensão epistêmica é assumida como extensão explícita do programa, vinculada à soberania de dados e aos conhecimentos tradicionais [5–6].

### Território e heterogeneidade

Povos originários, comunidades quilombolas, povos e comunidades de terreiro, ribeirinhas, pesqueiras e outras coletividades possuem histórias, direitos, formas de organização e territorialidades diversas. Reconhecer diferenças internas, pertencimentos sobrepostos, mobilidade e territórios sem delimitação oficial é requisito metodológico. O Decreto nº 6.040/2007 [7](referencias.md#ref-7) oferece referência normativa, sem substituir autodenominações, direitos específicos e protocolos próprios.

### Processos estruturais de vulnerabilização socioambiental

A investigação concentra-se nas relações históricas, sociais, econômicas e institucionais que distribuem desigualmente exposição ambiental, infraestrutura, direitos e proteção. As categorias étnico-raciais permitem estudar desigualdades e processos de racialização, sem atribuir características intrínsecas às pessoas ou aos povos. Os modelos não devem naturalizar desigualdades, estigmatizar territórios, homogeneizar experiências ou inferir pertencimento por geolocalização. Reconhecem-se a autonomia, os conhecimentos, as estratégias de adaptação e o protagonismo das comunidades.

[Voltar ao sumário geral](README.md#sumário)

---

<a id="sec-03"></a>

## 03. CONTEXTO EMPÍRICO

### Brasil: evidências e lacunas

O Censo 2022 registrou 1.330.186 pessoas quilombolas e 1.694.836 pessoas indígenas na segunda apuração divulgada pelo IBGE [8–9]. São categorias de identificação distintas, potencialmente sobrepostas. Nos territórios quilombolas oficialmente delimitados, 90,02% dos moradores quilombolas em domicílios particulares permanentes conviviam com precariedade em água, esgoto ou coleta de lixo [8](referencias.md#ref-8). O dado descreve condições de infraestrutura nesse recorte, não atributos da população nem a totalidade das comunidades quilombolas.

| Evidência | Interpretação e cautela |
| :--- | :--- |
| 1.330.186 quilombolas | População identificada pelo Censo 2022; a publicação do IBGE deve acompanhar a versão dos dados. |
| 1.694.836 pessoas indígenas | População indígena identificada na segunda apuração; não equivale apenas à categoria cor ou raça indígena. |
| 90,02% | Condições de saneamento no recorte indicado; não atributo identitário nem prova causal isolada. |

### Lacunas de observação

A ausência de registro pode refletir cobertura insuficiente, barreiras institucionais, categorias administrativas incompletas ou decisão de não divulgar. Ausência de informação não significa ausência de comunidade, dano ou risco. Mapas distinguirão zero observado, dado ausente, dado suprimido, estimativa e observação válida. Territórios em conflito exigem avaliação de danos potenciais da divulgação; a recusa de compartilhar dados não reduzirá prioridade de proteção.

### Precedentes brasileiros

O Mapa de Conflitos Envolvendo Injustiça Ambiental e Saúde no Brasil, desenvolvido pela Fiocruz e FASE, documenta conflitos e impactos [10](referencias.md#ref-10). O ETNOCLIMA não deve duplicar esse acervo nem tratar seus registros como amostra probabilística nacional. O diferencial candidato está na integração verificável com séries ambientais, medidas populacionais, análise longitudinal, monitoramento comunitário e instrumentos de proteção de dados, mediante acordos e atribuição de fontes.

[Voltar ao sumário geral](README.md#sumário)

---

<a id="sec-04"></a>

## 04. ESTADO DA ARTE

### O que existe e o que investigar

O levantamento dirigido combina referências socioambientais e computacionais. Não é revisão sistemática concluída nem busca exaustiva de anterioridade tecnológica. A originalidade do ETNOCLIMA será avaliada por comparação com métodos estabelecidos, inclusive combinações competentes de ferramentas, e não pelo número de tecnologias reunidas.

| Precedente / tecnologia | Capacidade já estabelecida | Questão a testar |
| :--- | :--- | :--- |
| Fiocruz/FASE [10](referencias.md#ref-10) | Registro de conflitos e saúde ambiental | Integração longitudinal e evidência contextualizada. |
| Cemaden [11](referencias.md#ref-11) e MapBiomas [12](referencias.md#ref-12) | Monitoramento e séries espaciais | Cobertura local, calibração e comparabilidade. |
| FAIR e CARE [5–6,13] | Gestão e governança de dados | Implementação verificável com controle coletivo. |
| OGC SensorThings [14](referencias.md#ref-14) e PROV-O [15](referencias.md#ref-15) | Interoperabilidade e proveniência | Preservação do contexto em transformações. |
| Validity Constraints [16](referencias.md#ref-16) e controle de políticas [17](referencias.md#ref-17) | Restrições de validade e autorização | Verificação conjunta de validade, incerteza e uso. |
| JCGM GUM [18](referencias.md#ref-18) | Avaliação de incerteza metrológica | Integração da incerteza ao ciclo de evidência e decisão. |

### Contribuições candidatas

C1: protocolo territorial que relacione desigualdades de exposição, proteção, cobertura informacional e capacidades locais. C2: modelo computacional composicional para preservar validade física, temporal, espacial, proveniência e permissões. C3: arquitetura offline de observação e devolutiva pactuada. C4: benchmarks comparativos, inclusive resultados negativos. Cada contribuição é independente: o fracasso de uma hipótese computacional não invalida a pesquisa socioambiental.

### Revisão a executar

Registrar perguntas, bases (SciELO, Scopus ou Web of Science conforme acesso, ACM, IEEE e literatura cinzenta), buscas, critérios de inclusão, extração em duplicata e divergências. Incluir produção de pesquisadores negros, povos originários e comunidades quilombolas, inclusive materiais autorizados fora de indexadores, sem presumir representatividade ou dispensar critérios adequados de avaliação. Aplicar PRISMA 2020 [19](referencias.md#ref-19) quando pertinente. Documentar anterioridade; ausência em busca preliminar não prova pioneirismo.

[Voltar ao sumário geral](README.md#sumário)

---

<a id="sec-05"></a>

## 05. HIPÓTESES E MODELO EXPLICATIVO

### Uma agenda refutável

| Hipótese | Teste e resultado que a enfraquece |
| :--- | :--- |
| H1 — Desigualdade | Contrastes de exposição/proteção entre recortes definidos; ausência de diferença robusta ou alta sensibilidade enfraquece a hipótese naquele contexto. |
| H2 — Mecanismos | Documentos, séries temporais e evidência qualitativa sustentam processos de exclusão; explicações concorrentes mais consistentes enfraquecem a atribuição. |
| H3 — Computação | Núcleo contextual reduz conclusões inválidas e saídas não autorizadas perante baseline forte; equivalência com custo menor do baseline enfraquece a inovação. |
| H4 — Sensoriamento | Rede local melhora cobertura e qualidade observacional; erro, indisponibilidade ou custo excessivos inviabilizam o desenho. |
| H5 — Governança | Participação e controle pactuados melhoram adequação e contestação; dano, coerção ou ausência de benefício impedem expansão. |
| H6 — IA e risco | Melhor previsão frente a métodos simples, com calibração, cobertura e disparidades de erro aceitáveis; falhas graves impedem adoção. |

### Estrutura causal de trabalho

História fundiária, racialização e decisões institucionais podem influenciar ocupação territorial, infraestrutura, proteção pública e condições econômicas, que afetam exposição, vulnerabilidade e danos. O perigo físico depende também de meteorologia, relevo, hidrologia e uso do solo. A observabilidade depende da rede de sensores, acesso institucional e registro. O grafo causal será pactuado com especialistas e participantes; o alvo explicativo são mecanismos e intervenções sociais ou ambientais, não efeitos de uma identidade em si. Renda, infraestrutura e localização podem ser mediadores ou fatores de confusão, conforme a pergunta. Não ajustar automaticamente nem interpretar o contraste residual como medida causal de racismo. Pré-registrar estimandos, hipóteses de identificação, ajustes e sensibilidade.

[Voltar ao sumário geral](README.md#sumário)

---

<a id="sec-06"></a>

## 06. MENSURAÇÃO

### Indicadores e inferência territorial

Para área i e período t, Y é um desfecho ambiental observável (ex.: exposição de domicílio à inundação acima de limiar validado); g é uma categoria de identificação registrada de modo legítimo ou um recorte territorial, definidos separadamente. N(g, elegível) corresponde às unidades elegíveis com observação válida, na mesma unidade de análise do numerador. Grupos de pessoas não serão atribuídos a domicílios por localização; recortes territoriais não representam automaticamente identidades individuais.

$$
p(g)=\frac{n(g,\text{exposto})}{N(g,\text{elegível})}
$$

$$
\Delta=p(g)-p(\text{ref})\qquad RR=\frac{p(g)}{p(\text{ref})},\quad\text{se }p(\text{ref})>0
$$

Δ mede diferença absoluta; RR, razão de proporções. Exigem denominadores, janelas e critérios comparáveis. A referência é escolha analítica justificada, não padrão de normalidade. Reportar cobertura e ausências; com denominador zero ou cobertura insuficiente, a estimativa correspondente é indeterminada. Exemplo sintético: 40/100 domicílios expostos ante 20/100 em outro recorte dão Δ = 20 pontos percentuais e RR = 2. Não se trata de resultado empírico nem de atribuição racial ou causal.

| Família | Medida inicial |
| :--- | :--- |
| Exposição ambiental | Proporção exposta a inundação, calor, fumaça ou contaminação; por agente e janela. |
| Proteção e adaptação | Acesso a saneamento, rotas, alertas, infraestrutura e recursos; denominadores específicos. |
| Invisibilidade informacional | Cobertura observacional e registros ausentes ou desatualizados; sem inferência de ausência de risco. |
| Participação, autonomia e capacidades | Controle pactuado, soluções locais, contestação e benefícios; avaliação qualitativa sem ranquear povos. |

### Limites e estratégia de inferência

Estimar incerteza conforme amostragem, dependência espacial e cobertura; testar escala (MAUP), autocorrelação, seleção e ausências não aleatórias. Para causalidade, combinar estudos longitudinais, métodos quase-experimentais quando identificáveis, documentos e pesquisa participativa. Examinar também capacidades e soluções locais. Índices compostos exigem validação de constructo, pesos discutidos e sensibilidade. Não haverá escore de identidade, hierarquização de povos ou diagnóstico automático de racismo.

[Voltar ao sumário geral](README.md#sumário)

---

<a id="sec-07"></a>

## 07. ENGENHARIA E TECNOLOGIA

### Arquitetura sociotécnica de referência

A arquitetura separa coleta, armazenamento, processamento, interpretação e ação. Os nomes abaixo são componentes propostos, não produtos operacionais. O núcleo é modular para permitir substituição de tecnologias, auditoria independente e implantação local.

| Camada / componente | Função e requisito verificável |
| :--- | :--- |
| Sense + Edge + Mobile | Sensores e coleta comunitária offline; calibração, fila persistente, sincronização e tolerância a falhas. |
| Data | Conectores, catálogo, armazenamento de objetos, banco geoespacial, versionamento e qualidade. |
| Core + Evidence | Contratos de evidência, linhagem, incerteza, políticas de uso e auditoria de transformações. |
| Atlas | Mapas, séries temporais, indicadores, consulta espacial e visualizações com resolução autorizada. |
| AI + Twin | Previsão ambiental e simulação; calibração, auditoria de vieses, cobertura e avaliação territorial. |
| Alert | Comunicação de risco validada, acessível e integrada aos protocolos competentes; sem acionamento autônomo inicial. |
| Lab | Ambiente isolado de experimentos, conjuntos sintéticos, testes de segurança e reprodutibilidade. |

### Fluxo de dados e controle

Aquisição → ingestão → catálogo e armazenamento → transformação contextual → inferência → revisão e política de liberação → visualização ou ação autorizada. Metadados e permissões acompanham as transições. Separar cálculo e efeito permite impor revisão antes de alerta ou divulgação; por si só, não impede bypass. Identificadores sensíveis ficam segregados e não alimentam decisões de proteção individual.

### Implementação inicial candidata

PostgreSQL/PostGIS para vetores e metadados; armazenamento de objetos para rasters; Python com bibliotecas científicas e geoespaciais; serviços por API e cliente web/mobile offline. Avaliar formatos GeoPackage, GeoParquet, COG e STAC, conforme necessidade. A arquitetura admite alternativas equivalentes e deve ser escolhida por custo, segurança, manutenção e interoperabilidade; não há exigência de fornecedor específico.

[Voltar ao sumário geral](README.md#sumário)

---

<a id="sec-08"></a>

## 08. INFRAESTRUTURA DE DADOS

### Fontes e interoperabilidade

| Fonte candidata | Dados | Limitação principal |
| :--- | :--- | :--- |
| IBGE [8–9] | Censo, localidades e recortes territoriais | Defasagem censitária, sigilo e definição dos recortes. |
| Funai, INCRA, Palmares | Territórios e registros administrativos | Status jurídico e cobertura não equivalem à autodefinição. |
| INMET, Cemaden [11](referencias.md#ref-11), ANA | Meteorologia, chuva e hidrologia | Densidade de estações, lacunas, calibração e formatos. |
| INPE, MapBiomas [12](referencias.md#ref-12), Copernicus/NASA | Cobertura, queimadas, produtos de satélite | Resolução, nuvens, erros de classificação e escala. |
| Fiocruz/FASE [10](referencias.md#ref-10), Datasus, defesa civil | Conflitos, saúde e desastres | Subnotificação, restrições de acesso e comparabilidade. |
| Comunidades e sensores locais | Observação, memória, relatos e medições | Autorização, contextos de produção, segurança e limites de uso; não presumir disponibilidade. |

### Contrato mínimo de ingestão

Cada conjunto receberá identificador, fonte, versão, instrumento de uso, cobertura, unidade, referências espacial e temporal, método, ausências, qualidade e nível de acesso. Para dados de identificação, registrar origem legítima, finalidade e restrições sem exigir pertencimento onde desnecessário. Transformações terão versão do código, parâmetros, insumos e trilha. Metadados também podem revelar informação protegida e só serão expostos após avaliação.

### Pipeline e observabilidade

Ingestão idempotente com checksum, validação de esquema, quarentena para registros inconsistentes, reprocessamento por versão e histórico de correções. Harmonizar sistemas de referência, fusos, recortes e janelas sem descartar metadados originais. Verificar alterações de APIs, licenças e disponibilidade antes da integração: a lista não pressupõe acesso irrestrito ou APIs completas. A camada de mapas deve indicar data de atualização, lacunas e incerteza.

[Voltar ao sumário geral](README.md#sumário)

---

<a id="sec-09"></a>

## 09. COMPUTAÇÃO CIENTÍFICA

### Computação Contextual Territorial

A hipótese computacional é desenvolvida integralmente nas seções 14–25 deste volume. Uma observação pode estar numericamente correta, mas inadequada ao cálculo, à conclusão ou à divulgação. O modelo representa a evidência como um objeto acompanhado de contexto verificável, com semântica de autorização independente da validade científica.

$$
e=(v,d,S,T,U,P,A,Q)
$$

v: valor; d: dimensão física; S: suporte espacial e referência; T: janela e validade temporal; U: incerteza e dependências; P: proveniência; A: autorizações de uso; Q: qualidade. Uma transformação f é parcial: f(e₁,…,eₙ) somente produz evidência admissível quando seus contratos são satisfeitos.

### Fragmento formal e garantias condicionais

Para permissões positivas representadas como conjuntos de pares atômicos (finalidade, destinatário), sem exceções ou delegações, a regra Aout ⊆ A₁ ∩ … ∩ Aₙ impede ampliação de permissões ao longo de uma transformação. Por indução em um grafo acíclico, cada saída permanece contida nas autorizações de todos os ancestrais relevantes. Isso exige mediação de todos os caminhos, política correta e ausência de efeitos laterais não modelados; não prova não interferência nem segurança integral.

Para uma medição cujo intervalo [l,h] é um limite garantido, a proposição v ≥ θ é sustentada se l ≥ θ, refutada se h &lt; θ e indeterminada nos demais casos. Intervalos probabilísticos não são limites garantidos. O sistema deve separar validade da evidência, estado da proposição e autorização da ação. Para propagação de incerteza, considerar covariâncias e evitar assumir independência sem justificativa [18](referencias.md#ref-18).

### Linguagem própria: decisão baseada em evidências

O protótipo DSL 0.1 é exploratório, não prova de necessidade de uma linguagem. Comparar Python com unidades, geoprocessamento, proveniência e motor de políticas [17](referencias.md#ref-17) contra o núcleo contextual, incluindo restrições de validade [16](referencias.md#ref-16). Se a solução convencional for equivalente, priorizar biblioteca ou perfil de integração. Formalização mecanizada e testes de propriedades permanecem etapas pendentes; as seções 17–19 e 24 apresentam as demonstrações condicionais e o ensaio finito anterior.

[Voltar ao sumário geral](README.md#sumário)

---

<a id="sec-10"></a>

## 10. IA, HARDWARE E CONECTIVIDADE

### Pesquisa tecnológica aplicada

### Inteligência artificial e simulação

Iniciar com modelos físicos e estatísticos interpretáveis; testar aprendizado de máquina para previsão local e classificação ambiental, comparando referências simples. Separar treino e teste por espaço e tempo; medir calibração, erro, falsos negativos, incerteza e cobertura por recorte autorizado. Auditar vieses, variáveis substitutas e impactos desiguais [32](referencias.md#ref-32). Dados étnico-raciais, quando necessários e autorizados, servem à investigação de desigualdades e auditoria, não à inferência de identidade nem à restrição de proteção. Gêmeos digitais dependem de validação física.

### Projeto de estação experimental

| Subsistema | Especificação de pesquisa |
| :--- | :--- |
| Sensoriamento | Chuva, temperatura, umidade e nível hídrico conforme piloto; comparar com instrumento de referência. |
| Edge | Microcontrolador ou computador de baixo consumo; relógio, buffer local e identificação de medições. |
| Energia | Bateria e solar quando viável; dimensionar autonomia por balanço energético medido. |
| Conectividade | LoRaWAN, rede celular ou Wi-Fi conforme cobertura e regras locais; envio diferido e deduplicação. |
| Segurança e manutenção | Gabinete ambiental, autenticação, firmware assinado, atualização segura e registro de calibração. |

### Alertas e operação offline

O aplicativo mantém observações cifradas e mapas autorizados, indica idade dos dados e sincroniza de forma idempotente. Alertas iniciais são simulados; em campo, pactuar comunicação, acessibilidade, idioma e canais com comunidades e autoridades. Medir alarmes falsos, perdas, latência, alcance e compreensão. Falta de conexão ou dados não equivale a segurança; nem a prioridade de proteção depende de identidade, cadastro ou compartilhamento de dados.

[Voltar ao sumário geral](README.md#sumário)

---

<a id="sec-11"></a>

## 11. GOVERNANÇA E ÉTICA

### Soberania, direitos e segurança

CARE [5–6] e FAIR [13](referencias.md#ref-13) orientam a governança sem substituir acordos específicos. Respeitar os direitos dos povos originários sobre seus conhecimentos [31](referencias.md#ref-31). A LGPD [21](referencias.md#ref-21) classifica dados de origem racial ou étnica como sensíveis; definir base legal, necessidade, finalidade e responsabilidades por fluxo. Autorização coletiva não substitui consentimento individual quando exigido, nem o inverso. Acesso público a uma base não elimina riscos de uso secundário.

| Nível de acesso | Regra proposta |
| :--- | :--- |
| Público | Agregados e metadados revisados quanto a reidentificação e danos coletivos; suprimir quando necessário. |
| Restrito a pesquisa | Acesso nominal, finalidade, prazo, revisão e ambiente controlado. |
| Comunitário | Controle pactuado, devolutivas, correção, restrição de exportação e eventual retirada de permissões. |
| Protegido / não coletar | Locais sagrados, pessoas em risco, coordenadas e saberes protegidos: não coletar por padrão; autorização específica e necessidade demonstrada. |

### Ameaças e contramedidas

Considerar extração por usuários internos, reidentificação por cruzamento, adulteração de telemetria, abuso de API, vazamento de localização e revogação durante operação offline. Aplicar menor privilégio, separação entre organizações, criptografia, logs controlados, chaves rotativas e revisão de exportações. Revogação offline tem limites: políticas com prazo curto, bloqueio de novas divulgações e reconciliação após conexão, sem prometer apagar cópias externas.

### Participação e retorno

Antes de campo, pactuar representação legítima, participação voluntária, benefícios, autoria e custódia; respeitar protocolos próprios, consulta e consentimento aplicáveis, e obter avaliação ética quando exigida [33](referencias.md#ref-33). Prever recurso, retirada e alternativas à coleta. Não condicionar serviços ou proteção à participação. Devolver resultados em formatos acessíveis; não publicar saberes ou dados sem autorização. Dados sintéticos e agregados avaliados podem permitir auditoria sem violar direitos.

[Voltar ao sumário geral](README.md#sumário)

---

<a id="sec-12"></a>

## 12. AVALIAÇÃO

### Protocolo de validação e critérios de decisão

O desenho combina avaliação socioambiental, computacional, metrológica e participativa. Cada estudo terá protocolo, plano de análise, critérios de inclusão/exclusão e desvios. Definir amostras, margens e limiares de disparidade a partir de piloto, poder/precisão, segurança e deliberação com participantes, antes do ensaio confirmatório. Distinguir falha de cobertura, erro de modelo e desigualdade real de exposição.

| Experimento | Comparador e métricas |
| :--- | :--- |
| E1 — Exposição e proteção | Estimativas simples versus modelos espaciais/longitudinais; cobertura, incerteza, sensibilidade e interpretação participativa. |
| E2 — Núcleo computacional | A: pipeline convencional; B: baseline forte com unidades, proveniência, políticas e restrições; C: núcleo contextual. Aceitação inválida, liberação indevida, rejeição legítima, custo e latência. |
| E3 — Rede de sensores | Instrumento de referência; viés, RMSE, deriva, perda de pacotes, autonomia e disponibilidade por estação. |
| E4 — IA e risco | Modelo simples e método físico; calibração, erro, cobertura e disparidades, inclusive falsos negativos. |
| E5 — Usabilidade e governança | Processo atual e protótipo pactuado; acessibilidade, autonomia, benefícios, recurso e danos relatados. |

### Regras de refutação e segurança

O núcleo só será promovido se reduzir falhas sem degradação além das margens pré-especificadas. Testar unidade errada, validade expirada, CRS incompatível, duplicação, dependências e revogação. Incluir reidentificação por cruzamento, inferência indevida de pertencimento e exclusão territorial. Nenhuma vantagem média compensa falha crítica de divulgação, alerta não autorizado ou dano discriminatório grave: bloquear implantação até correção e reavaliação.

### Reprodutibilidade

Publicar código autorizado, ambientes, sementes, manifestos, resultados permitidos, scripts, intervalos e resultados negativos. Documentar limites de representatividade, grupos não avaliáveis e critérios de supressão; preservar privacidade. O ensaio finito da seção 24 não valida IA, redes, impactos sociais ou causalidade. Os experimentos confirmatórios não foram realizados.

[Voltar ao sumário geral](README.md#sumário)

---

<a id="sec-13"></a>

## 13. EXECUÇÃO E COOPERAÇÃO

### Do programa científico à tecnologia utilizável

| Fase | Entregável e condição de avanço |
| :--- | :--- |
| P0 — Preparação | Revisão dirigida ampliada, protocolos, acordos, catálogo e estudo de anterioridade. Aprovação antes de campo. |
| P1 — Protótipo científico | Atlas com dados públicos versionados, pipeline e dataset sintético; verificar rastreabilidade e qualidade. |
| P2 — Núcleo experimental | Core e benchmark com oráculo independente; decidir biblioteca, perfil de integração ou linguagem. |
| P3 — Piloto pactuado | Piloto voluntário; estações calibradas, aplicativo offline, devolutivas, ética aplicável e governança. |
| P4 — Avaliação e expansão | Resultados replicáveis, análise de custos, riscos, manutenção e benefício; expansão somente após validação. |

### Três frentes institucionais, sem subordinação presumida

Instituto IMOTEC: coordenação científica proposta, metodologia, educação, relações comunitárias e cooperação acadêmica. AnniLab: pesquisa tecnológica, prototipagem, hardware, computação experimental e validação de conceitos. AnnITech: engenharia de produção, infraestrutura, segurança, integração e sustentação. Instrumentos específicos deverão definir titularidade, responsabilidades, financiamento e transferência tecnológica; não se presume parceria externa ou aprovação já realizada.

### Produção e transferência de conhecimento

Publicações científicas, protocolos, documentação, software, conjuntos sintéticos, capacitação e soluções tecnológicas poderão ser produzidos conforme acordos de titularidade, benefícios e licenciamento. Depósito científico e DOI dependem de autorização editorial. O GitHub pode versionar materiais permitidos, sem substituir revisão por pares nem divulgar dados restritos.

### Conclusão

O ETNOCLIMA articula investigação do racismo ambiental e desenvolvimento tecnológico. A proteção territorial e o protagonismo das comunidades orientam requisitos e critérios de valor; a tecnologia tem agenda científica própria, avaliada por rigor, utilidade, segurança, equidade e governança. A contribuição será demonstrada por evidências comparativas e participação pactuada, não por alegações antecipadas de ineditismo.

[Voltar ao sumário geral](README.md#sumário)

---

[Continuar para a Parte II](parte-ii.md)
