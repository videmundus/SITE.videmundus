
-----------------------------------------------------------------------------------------------------------------------
UPDATE VM_SITE_CMS_CUSTOM_PAGE_BLOCK
SET [Content] = '{
  "title": "ECOSSISTEMA MUNDUS",
  "subtitle": "Uma coleção de produtos criados para resolver problemas reais de identidade, dados e decisão.",
  "description": "",
  "features": [
    {
      "title": "Mundus Security",
      "tag": "Identidade e Governança",
      "image": "icons/identity_card.png",
      "text": "Controle centralizado de identidades, permissões e acesso para ecossistemas corporativos modernos."
    },
    {
      "title": "Mundus Data Collector",
      "tag": "Coleta de Dados",
      "image": "icons/data_3d.png",
      "text": "Coleta inteligente de dados em campo com foco em rastreabilidade, auditoria e qualidade da informação."
    },
    {
      "title": "Mundus Crop Planning",
      "tag": "Tomada de Decisão",
      "image": "icons/plan_chart.png",
      "text": "Planejamento operacional auxiliado por modelagem matemática e otimização de cenários."
    }
  ]
}'
WHERE [Type] = 'features-grid'
  AND [CustomPageId] = (SELECT TOP 1 [Id] FROM VM_SITE_CMS_CUSTOM_PAGE WHERE [Code] = 'vide-mundus-website');



-----------------------------------------------------------------------------------------------------------------------
INSERT INTO VM_SITE_CMS_CUSTOM_PAGE_BLOCK 
(
    [Id], 
    [Type], 
    [Content], 
    [CustomPageId], 
    [CreatedOn], 
    [CreatedByApplicationUserId], 
    [IsDeleted], 
    [IsActive]
)
VALUES 
(
    NEWID(), -- Cria um Guid único para a chave primária do bloco
    'applied-experience', -- O discriminador que o Angular lê no @switch
    '{
      "title": "EXPERIÊNCIA APLICADA",
      "subtitle": "Experiência construída em projetos corporativos, científicos e operacionais, transformada em soluções para problemas reais.",
      "specialties": [
        { 
          "title": "Arquitetura de Software", 
          "text": "Arquitetura orientada a domínio, integrações corporativas, APIs e sistemas distribuídos projetados para evoluir com segurança e confiabilidade." 
        },
        { 
          "title": "Governança e Segurança", 
          "text": "Autenticação, autorização, auditoria de eventos e controle de permissões para aplicações corporativas que exigem segurança e governança." 
        },
        { 
          "title": "Produtos Digitais", 
          "text": "Evolução de soluções desenvolvidas para necessidades específicas em produtos digitais capazes de atender segmentos inteiros de mercado." 
        },
        { 
          "title": "Agronegócio e Meio Ambiente", 
          "text": "Experiência em projetos corporativos, científicos e governamentais voltados ao agronegócio, engenharia florestal e gestão ambiental."
        },
        { 
          "title": "Integração de Sistemas", 
          "text": "Integração de sistemas, dados e processos através de APIs, serviços especializados e estratégias de comunicação entre aplicações." 
        },
        { 
          "title": "Pesquisa Operacional", 
          "text": "Modelagem matemática, otimização e apoio à tomada de decisão para cenários operacionais de alta complexidade." 
        }
      ],
      "metrics": [
        { "label": "Arquitetura de Software", "percentage": 95 },
        { "label": "Governança e Segurança", "percentage": 90 },
        { "label": "Pesquisa Operacional", "percentage": 75 },
        { "label": "Agronegócio", "percentage": 80 },
        { "label": "Integração de Sistemas", "percentage": 90 },
        { "label": "Produtos Digitais", "percentage": 85 }
      ]
    }',
    -- Subquery inteligente que localiza o Id correto da página satélite
    (SELECT TOP 1 [Id] FROM VM_SITE_CMS_CUSTOM_PAGE WHERE [Code] = 'vide-mundus-website'),
    GETUTCDATE(), -- Data de criação com base no relógio do servidor (UTC)
    '00000000-0000-0000-0000-000000000000', -- Substitua pelo Guid do seu usuário administrador se necessário
    0, -- IsDeleted = False
    1  -- IsActive = True
);

UPDATE VM_SITE_CMS_CUSTOM_PAGE_BLOCK
SET [Content] = '{
      "title": "EXPERIÊNCIA APLICADA",
      "subtitle": "Experiência construída em projetos corporativos, científicos e operacionais, transformada em soluções para problemas reais.",
      "description": "",
      "specialties": [
        { 
          "title": "Arquitetura de Software", 
          "text": "Arquitetura orientada a domínio, integrações corporativas, APIs e sistemas distribuídos projetados para evoluir com segurança e confiabilidade." 
        },
        { 
          "title": "Governança e Segurança", 
          "text": "Autenticação, autorização, auditoria de eventos e controle de permissões para aplicações corporativas que exigem segurança e governança." 
        },
        { 
          "title": "Produtos Digitais", 
          "text": "Evolução de soluções desenvolvidas para necessidades específicas em produtos digitais capazes de atender segmentos inteiros de mercado." 
        },
        { 
          "title": "Agronegócio e Meio Ambiente", 
          "text": "Experiência em projetos corporativos, científicos e governamentais voltados ao agronegócio, engenharia florestal e gestão ambiental."
        },
        { 
          "title": "Integração de Sistemas", 
          "text": "Integração de sistemas, dados e processos através de APIs, serviços especializados e estratégias de comunicação entre aplicações." 
        },
        { 
          "title": "Pesquisa Operacional", 
          "text": "Modelagem matemática, otimização e apoio à tomada de decisão para cenários operacionais de alta complexidade." 
        }
      ],
      "metrics": [
        { "label": "Arquitetura de Software", "percentage": 95 },
        { "label": "Governança e Segurança", "percentage": 90 },
        { "label": "Pesquisa Operacional", "percentage": 75 },
        { "label": "Agronegócio", "percentage": 80 },
        { "label": "Integração de Sistemas", "percentage": 90 },
        { "label": "Produtos Digitais", "percentage": 85 }
      ]
    }'
WHERE [Type] = 'applied-experience'
  AND [CustomPageId] = (SELECT TOP 1 [Id] FROM VM_SITE_CMS_CUSTOM_PAGE WHERE [Code] = 'vide-mundus-website');



-----------------------------------------------------------------------------------------------------------------------
INSERT INTO VM_SITE_CMS_CUSTOM_PAGE_BLOCK 
(
    [Id], [Type], [Content], [CustomPageId], [CreatedOn], [CreatedByApplicationUserId], [IsDeleted], [IsActive]
)
VALUES 
(
    NEWID(),
    'complex-problems', -- 🎯 O discriminador do switch
    '{
      "title": "COMO ENXERGAMOS PROBLEMAS COMPLEXOS",
      "subtitle": "Todo desafio parece complexo quando observado pela primeira vez.",
      "description": "Nossa abordagem consiste em decompor sistemas, processos e regras de negócio em componentes menores, compreensíveis e mensuráveis. É assim que transformamos complexidade em clareza.",
      "steps": [
        { "id": "01", "name": "PROBLEMA", "description": "Diagnóstico e isolamento do gargalo operacional ou de negócio." },
        { "id": "02", "name": "MODELAGEM", "description": "Tradução de regras em estruturas lógicas e arquitetura de dados." },
        { "id": "03", "name": "ANÁLISE", "description": "Simulação de cenários, testes de estresse e validação de restrições." },
        { "id": "04", "name": "DECISÃO", "description": "Apoio analítico e inteligência aplicada para escolhas seguras." },
        { "id": "05", "name": "SOLUÇÃO", "description": "Entrega end-to-end de software robusto e escalável." }
      ]
    }',
    (SELECT TOP 1 [Id] FROM VM_SITE_CMS_CUSTOM_PAGE WHERE [Code] = 'vide-mundus-website'),
    GETUTCDATE(), '00000000-0000-0000-0000-000000000000', 0, 1
);

UPDATE VM_SITE_CMS_CUSTOM_PAGE_BLOCK 
SET [Content] = 
    '{
      "title": "COMO ENXERGAMOS PROBLEMAS COMPLEXOS",
      "subtitle": "Todo desafio parece complexo quando observado pela primeira vez.",
      "description": "Nossa abordagem consiste em decompor sistemas, processos e regras de negócio em componentes menores, compreensíveis e mensuráveis. É assim que transformamos complexidade em clareza.",
      "steps": [
        { "id": "01", "name": "PROBLEMA", "description": "Diagnóstico e isolamento do gargalo operacional ou de negócio." },
        { "id": "02", "name": "MODELAGEM", "description": "Tradução de regras em estruturas lógicas e arquitetura de dados." },
        { "id": "03", "name": "ANÁLISE", "description": "Simulação de cenários, testes de estresse e validação de restrições." },
        { "id": "04", "name": "DECISÃO", "description": "Apoio analítico e inteligência aplicada para escolhas seguras." },
        { "id": "05", "name": "SOLUÇÃO", "description": "Entrega end-to-end de software robusto e escalável." }
      ]
    }'
WHERE [Type] = 'complex-problems'
  AND [CustomPageId] = (SELECT TOP 1 [Id] FROM VM_SITE_CMS_CUSTOM_PAGE WHERE [Code] = 'vide-mundus-website');


-----------------------------------------------------------------------------------------------------------------------
INSERT INTO VM_SITE_CMS_CUSTOM_PAGE_BLOCK 
(
    [Id], [Type], [Content], [CustomPageId], [CreatedOn], [CreatedByApplicationUserId], [IsDeleted], [IsActive]
)
VALUES 
(
    NEWID(),
    'trajectory',
    '{
      "title": "TRAJETÓRIA",
      "subtitle": "Projetos e parcerias que ajudaram a construir nossa trajetória.",
      "description": "Olhe sempre para a frente, mantenha o olhar fixo no que está diante de você - Provérbios 4:25",
      "partners": [
        { "name": "SISEMA", "description": "Sistema Estadual de Meio Ambiente e Recursos Hídricos", "color": "#000", "background-color": "#FFF", "image": "logo.SISEMA-MG.png", "link": "https://meioambiente.mg.gov.br/" },
        { "name": "V&M", "description": "Vallourec & Mannesmann", "image": "logo.V&M.jpg", "color": "#000", "background-color": "#"FFF, "link": "https://brazil.vallourec.com/" },
        { "name": "INVENTAR", "description": "Inventar GMB Consultoria", "image": "logo.INVENTAR-GMB.jfif", "color": "#008233", "background-color": "#F4EFEA", "link": "https://inventargmb.com.br/" },
        { "name": "EUCATEX", "description": "Eucatex S/A Indústria e Comércio", "image": "logo.EUCATEX.png", "color": "#000", "background-color": "#FFF", "link": "https://www.eucatex.com.br/" },
        { "name": "FUNDECC", "description": "Fundação de Desenvolvimento Científico e Cultural", "image": "logo.FUNDECC.jpg", "color": "#000", "background-color": "#FFF", "link": "https://fundecc.org.br/" },
        { "name": "LEMAF", "description": "Laboratório de Estudos e Manejo Florestal", "image": "logo.LEMAF.png", "color": "#FFF", "background-color": "#000", "link": "https://lemaf.ufla.br/" },
        { "name": "INOVI", "description": "Inovi Tecnologia e Meio Ambiente", "image": "logo.INOVI.jpg", "color": "#000", "background-color": "#FFF", "link": "" },
        { "name": "VCP", "description": "Votorantim Celulose e Papel", "image": "logo.VCP.png", "color": "#000", "background-color": "#FFF", "link": "" }
      ]
    }',
    (SELECT TOP 1 [Id] FROM VM_SITE_CMS_CUSTOM_PAGE WHERE [Code] = 'vide-mundus-website'),
    GETUTCDATE(), '00000000-0000-0000-0000-000000000000', 0, 1
);

-- DELETE FROM VM_SITE_CMS_CUSTOM_PAGE_BLOCK WHERE Id = '6098C1B1-12B5-4279-8E41-01EFED7F5607'



-----------------------------------------------------------------------------------------------------------------------
INSERT INTO VM_SITE_CMS_CUSTOM_PAGE_BLOCK 
(
    [Id], [Type], [Content], [CustomPageId], [CreatedOn], [CreatedByApplicationUserId], [IsDeleted], [IsActive]
)
VALUES 
(
    NEWID(),
    'lets-talk',
    '{
      "title": "VAMOS CONVERSAR?",
      "subtitle": "Se você procura uma solução pronta, conheça o Ecossistema Mundus. Se o seu desafio exige algo único, vamos projetar essa solução juntos.",
      "description": "",
      "address": "",
      "phone": "",
      "contact-email": "contato@videmundus.com.br"
    }',
    (SELECT TOP 1 [Id] FROM VM_SITE_CMS_CUSTOM_PAGE WHERE [Code] = 'vide-mundus-website'),
    GETUTCDATE(), '00000000-0000-0000-0000-000000000000', 0, 1
);