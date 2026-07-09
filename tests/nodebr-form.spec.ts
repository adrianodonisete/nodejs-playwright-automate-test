import { test } from '@playwright/test';

const FORM_URL = 'https://forms.gle/5mGHXVKDLMFtjwBz7';

const PALESTRA = {
  titulo: 'Monitoramento FullStack com Open Telemetry: Observabilidade de ponta a ponta',
  descricao: `Nesta palestra, vou mostrar como instrumentar aplicações de ponta a ponta com OpenTelemetry, capturando métricas, traces e logs ao longo de todo o ciclo de uma requisição. Você vai aprender a identificar erros, entender por que eles acontecem e corrigir mais rápido—com exemplos reais e um template inicial para adoção rápida.

Você também vai ver como transformar telemetria em insights automáticos usando MCPs (Model Context Protocol) para gerar relatórios a partir do seu stack de observabilidade—por exemplo, com um MCP do Grafana para produzir resumos de incidentes, relatórios de saúde de releases e diagnósticos de "o que mudou" usando ferramentas open source.

Temário:
- Por que observabilidade fullstack importa: do browser ao banco de dados
- Fundamentos do OpenTelemetry: métricas, traces, logs e propagação de contexto
- Instrumentação em JavaScript + Node.js: onde criar sinais (e por quê)
- Correlação na prática: conectando erros, traces, logs e impacto no usuário
- Detecção de anomalias: SLOs, alertas e dashboards acionáveis
- Pipelines de exportação: OpenTelemetry Collector e backends open source comuns
- Ops com MCP: gerando relatórios a partir do Grafana (e outras ferramentas)
- Template inicial + estratégia de adoção incremental sem quebrar produção`,
};

const PALESTRANTE = {
  nome: 'Erick Wendel',
  telefone: '11982640522',
  email: 'erickwendel@gmail.com',
  miniBio: `Erick Wendel é um colaborador coração do projeto do Node.js, keynote speaker e educador profissional. Ele já realizou mais de 100 palestras técnicas em mais de 20 países ao redor do mundo. Foi reconhecido como Especialista em Node.js com os prêmios Google Developer Expert, Microsoft MVP e GitHub Stars. Erick Wendel já treinou mais de 100.000 pessoas em todo o mundo através de sua própria empresa, https://ew.academy`,
  links: 'https://x.com/erickwendel_\nhttps://linkedin.com/in/erickwendel\nhttps://github.com/erickwendel\nhttps://erickwendel.com.br/blog',
};

test.setTimeout(60000);

test('preencher formulario NodeBR - NAO SUBMETER', async ({ page }) => {
  await page.goto(FORM_URL, { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);

  // 1. Titulo - first visible text input
  await page.locator('input[type="text"]').first().fill(PALESTRA.titulo);

  // 2. Descricao / Topicos da Apresentacao - first textarea
  await page.locator('textarea').first().fill(PALESTRA.descricao);

  // 3. Seu Nome - second visible text input
  await page.locator('input[type="text"]').nth(1).fill(PALESTRANTE.nome);

  // 4. Seu Telefone - third visible text input
  await page.locator('input[type="text"]').nth(2).fill(PALESTRANTE.telefone);

  // 5. Seu Email - fourth visible text input
  await page.locator('input[type="text"]').nth(3).fill(PALESTRANTE.email);

  // 6. Mini Biografia - second textarea
  await page.locator('textarea').nth(1).fill(PALESTRANTE.miniBio);

  // 7. Github/Linkedin/blog - fifth visible text input
  await page.locator('input[type="text"]').nth(4).fill(PALESTRANTE.links);

  // 8. Voce ja participou do NodeBR? - first radio group, option "Sim, como palestrante"
  const radioGroups = page.locator('div[role="radiogroup"]');
  const nodebrRadios = radioGroups.first().locator('div[role="radio"]');
  await nodebrRadios.nth(1).click();

  // 9. Quantas vezes ja palestrou? - second radio group, option "Mais de tres vezes"
  const vezesRadios = radioGroups.nth(1).locator('div[role="radio"]');
  await vezesRadios.nth(2).click();

  // Pausa para validacao manual - NAO SUBMETER
  await page.pause();
});