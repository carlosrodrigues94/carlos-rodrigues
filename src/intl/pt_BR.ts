export const pt_BR = {
  WHO_AM_I:
    "Olá. Meu nome é Carlos e sou um Engenheiro de Software Full Stack com mais de <highlight>{{years}} anos de experiência</highlight>, especializado na construção de sistemas.",
  DEBEX_GROUP_EXPERIENCE: `Atuei desenvolvendo e mantendo uma plataforma de ERP focada em ajudar empresas brasileiras a alcançar mais clientes.`,
  ILIA_DIGITAL_EXPERIENCE: `Trabalhei alocado em uma empresa de criptoativos, atuando na migração de código legado e em melhorias de performance.`,
  ROCKET_CHAT_EXPERIENCE: `Trabalhei na plataforma principal do Rocket.Chat, realizando correções e implementando melhorias, incluindo autenticação e integração com outros sistemas utilizados por mais de 1 milhão de clientes em todo o mundo.`,
  SYSMAP_EXPERIENCE: `Atualmente trabalho na Natura&Co, onde ajudo a desenhar e configurar ambientes, além de melhorar a performance de sistemas utilizados por mais de 30 milhões de clientes.`,
  WISER_EXPERIENCE: `Fui um dos responsáveis por projetar e implementar um gateway de pagamentos para migrar todos os clientes da empresa (mais de 300 mil) para esse novo sistema.`,
  THE_STEPS_IO_EXPERIENCE:
    "Atuo como desenvolvedor full stack implementando novas funcionalidades e melhorias em um sistema focado em auxiliar o processo de abertura de empresas nos Estados Unidos.",
  TECHNOLOGIES: "Tecnologias",
  CERTIFICATIONS: "Certificações",
  CHALLENGES: "Desafios",
  EXPERIENCE: "Experiência",
  SOFTWARE_ENGINEER: "Engenheiro de Software",
  CERTIFICATION_EF_SET:
    "Certificação de proficiência em inglês pela EF Standard English Test (EF SET), projetada para avaliar habilidades de leitura e compreensão auditiva com base no CEFR (Quadro Europeu Comum de Referência para Línguas).",
  CERTIFICATION_FIAP:
    "Curso voltado para aprender a projetar e implementar soluções em nuvem nos provedores de nuvem mais populares.",
  CERTIFICATION_IGNITE:
    "Bootcamp completo do zero ao deploy de aplicações utilizando tecnologias como: React, Next.js, Typescript e Docker.",
  CERTIFICATION_GO_STACK:
    "Bootcamp completo para aprender a construir aplicações rápidas utilizando React, Node.js, React Native, Docker e Postgres.",
  CHALLENGE_WISER:
    "Um dos maiores desafios da minha carreira foi construir uma solução de <b>Gateway de Pagamentos</b> responsável por processar todas as cobranças do principal serviço da empresa. Essa solução precisava suportar transações de mais de 200.000 clientes e escalar para ainda mais, garantindo a segurança dos dados. Junto com minha equipe, decidimos implementar uma arquitetura de microsserviços utilizando <b>Design Orientado a Eventos</b> e <b>multi-tenancy</b> para o banco de dados, com comunicação assíncrona baseada em <b>Apache Kafka</b> e <b>NestJS</b> como framework principal. O projeto foi um sucesso e continua sustentando os produtos da empresa.",
  CHALLENGE_DEBEX:
    "Na Debex Group, minha equipe e eu trabalhamos na sincronização de uma Plataforma Web e Mobile projetada para ajudar empresas a expandirem sua base de clientes. Os negócios podiam lançar cupons de desconto em um mapa dentro de um raio específico, permitindo que usuários próximos os visualizassem e resgatassem. Esses cupons podiam ser validados em loja para fidelização. Os principais desafios incluíram o cálculo da <b>geolocalização</b> dos cupons usando latitude e longitude, e o <b>agrupamento de cupons</b> ao afastar o zoom do mapa. A plataforma continua atendendo com sucesso mais de 10.000 clientes em todo o Brasil, todos utilizando-a.",
  CHALLENGE_ROCKET_CHAT:
    "O Rocket.Chat atende uma ampla gama de clientes. Na minha equipe, trabalhei em melhorias na plataforma para garantir que o sistema pudesse escalar e suportar mais de 2 milhões de usuários, mantendo integrações confiáveis com diversos provedores como <b>Microsoft Teams</b>, <b>Google Authenticator</b> e muitos outros. O Rocket.Chat é uma plataforma de chat open-source desenvolvida por uma equipe multicultural distribuída globalmente.",
  CHALLENGE_SYSMAP:
    "Um dos principais desafios que enfrentei na SysMap (alocado à Natura &CO) surgiu após um ataque de negação de serviço que causou prejuízos de centenas de milhares de dólares. A solução que entreguei envolveu a validação do ID do usuário e número de telefone usando uma tabela <b>DynamoDB</b>, onde configurei um <b>GSI</b> com chave composta e um <b>TTL</b> de um dia. Esse processo de validação, combinado com verificações no provedor de SMS, garantiu que tanto o usuário quanto o número de destino estivessem autorizados a receber as mensagens. A solução está atualmente em produção, atendendo todos os clientes existentes e novos da Natura &CO, mais de 14 milhões de usuários.",
  TEMP_DURATION_ONE_MONTH: "1 mês",
  TEMP_DURATION_MONTHS: "{{count}} meses",
  ADDITIONAL_TEMPORARY_EXPERIENCES: "Experiências temporárias adicionais",
  TECH_STACK: "Tech Stack",

  SERASA_EXPERIAN_TEMP_EXPERIENCE: `Trabalhei na Serasa Experian, contribuindo para o desenvolvimento frontend e backend de uma solução em larga escala para dados de crédito e negócios.
Projetei e implementei funcionalidades do módulo "Relatórios", permitindo visualização de dados e insights para usuários finais.
Construí serviços backend em Python (Django) e Node.js, integrando com sistemas internos e fluxos de processamento de dados.
Desenvolvi funcionalidades frontend em React e TypeScript, com foco em performance e experiência do usuário.
Trabalhei com PostgreSQL para modelagem e otimização de dados, garantindo tratamento eficiente de grandes volumes.`,

  RIVIAN_AUTOMOTIVE_TEMP_EXPERIENCE: `Desenvolvi e mantive aplicações microfrontend em React e GraphQL, contribuindo para uma arquitetura frontend escalável e modular.
Atuei em serviços de ordem de serviço (Work Order), construindo e aprimorando funcionalidades backend com Node.js e NestJS.
Projetei APIs GraphQL para otimizar o carregamento de dados e melhorar a performance em aplicações frontend distribuídas.
Utilizei serviços da AWS, como ECS, Lambda, S3 e SQS, para sustentar sistemas escaláveis orientados a eventos.
Colaborei com equipes multifuncionais em ambiente ágil para entregar funcionalidades de alta qualidade, com foco em performance e manutenibilidade.`,

  EAGLE_SCD_TEMP_EXPERIENCE: `Lideri a implementação de diversos métodos de pagamento bancários em produtos de crédito, integrando Itaú, Caixa, Banco do Brasil e Bradesco.
Projetei e desenvolvi fluxos de pagamento com PIX, garantindo confiabilidade, consistência e tratamento adequado das transações entre sistemas.
Construí e mantive serviços backend em Node.js e NestJS, com foco em escalabilidade e arquitetura limpa.
Implementei comunicação assíncrona com RabbitMQ para processamento de pagamentos e maior resiliência do sistema.
Trabalhei com MongoDB e PostgreSQL para modelagem e persistência de dados, garantindo integridade em operações financeiras.
Colaborei de perto com equipes de produto e negócios para entregar soluções de pagamento seguras e em conformidade.`,
};
