import { ICONS } from '../icons';

type IconName = keyof typeof ICONS;

// Names as written in data.ts. Anything without an official logo is shown as text only.
const LOGOS: Record<string, (IconName | 'pentaho')[]> = {
  'Java 21': ['openjdk'], Java: ['openjdk'], MCP: ['modelcontextprotocol'], PostgreSQL: ['postgresql'], OpenTelemetry: ['opentelemetry'],
  'Maven Central': ['apachemaven'], Maven: ['apachemaven'], 'Spring Boot': ['springboot'], RabbitMQ: ['rabbitmq'], Keycloak: ['keycloak'],
  React: ['react'], TypeScript: ['typescript'], npm: ['npm'], Python: ['python'], AWS: ['amazonwebservices'],
  LangChain: ['langchain'], LangGraph: ['langgraph'], Snowflake: ['snowflake'], Terraform: ['terraform'], Docker: ['docker'],
  Cloudera: ['cloudera'], Kafka: ['apachekafka'], Spark: ['apachespark'], Hive: ['apachehive'], PyTorch: ['pytorch'],
  Kubernetes: ['kubernetes'], Tableau: ['tableau'], 'Pentaho Data Integration': ['pentaho'], 'Pentaho Data Catalog': ['pentaho'],
  // Skills
  'Agentic AI & MCP': ['modelcontextprotocol'],
  'RAG & LLM orchestration (LangChain, LangGraph)': ['langchain', 'langgraph'],
  'Claude, OpenAI & Gemini': ['claude', 'openai', 'googlegemini'],
  'Observability (OpenTelemetry)': ['opentelemetry'],
  'Python (PyTorch / scikit-learn)': ['python', 'pytorch', 'scikitlearn'],
  'Java (Core, Spring)': ['openjdk', 'spring'],
  'AWS & Big Data Platforms': ['amazonwebservices'],
  'Snowflake & Amazon Athena': ['snowflake', 'amazonwebservices'],
  'Streaming & CDC (Kafka / Kinesis / Debezium)': ['apachekafka'],
  'Pentaho Data Integration & Data Catalog': ['pentaho'],
  'Terraform (Infrastructure as Code)': ['terraform'],
  'Docker & Kubernetes': ['docker', 'kubernetes'],
  'CI/CD (GitHub Actions, GitLab, Jenkins)': ['githubactions', 'gitlab', 'jenkins'],
};

// Logos always sit beside the name they stand for, so they are hidden from screen readers.
export function Icon({ name, size = 18, color = 'currentColor' }: { name: IconName; size?: number; color?: string }) {
  return <svg className="icon" viewBox="0 0 24 24" width={size} height={size} fill={color} aria-hidden="true"><path d={ICONS[name]} /></svg>;
}

export function Mark({ file, size = 28 }: { file: string; size?: number }) {
  return <img className="mark" src={`/logos/${file}`} alt="" width={size} height={size} />;
}

export function Logos({ of }: { of: string }) {
  return LOGOS[of]?.map(name => name === 'pentaho' ? <Mark key={name} file="pentaho.png" size={18} /> : <Icon key={name} name={name} />) ?? null;
}

export function Stack({ items }: { items: string[] }) {
  return <ul className="stack tech" aria-label="Technologies">{items.map(item => <li key={item}><Logos of={item} />{item}</li>)}</ul>;
}

// Company names set in their own wordmarks. The accessible name stays the company name.
export function CompanyName({ name }: { name: string }) {
  if (name === 'Pentaho') return <img className="company pentaho" src="/logos/pentaho-wordmark.webp" alt={name} />;
  if (name === 'Hitachi Vantara') return <img className="company vantara" src="/logos/hitachi-vantara.svg" alt={name} />;
  if (name === 'Cognizant') return <svg className="company cognizant" viewBox="0 9 24 6" role="img" aria-label={name}><path d={ICONS.cognizant} /></svg>;
  return <>{name}</>;
}

export function IssuerLogo({ issuer }: { issuer: string }) {
  if (issuer.includes('AWS')) return <Icon name="amazonwebservices" size={28} color="#232f3e" />;
  if (issuer.includes('Oracle')) return <Icon name="oracle" size={28} color="#f80000" />;
  if (issuer.includes('Cognizant')) return <Mark file="cognizant.png" />;
  if (issuer.includes('Google Cloud')) return <Icon name="googlecloud" size={28} color="#4285f4" />;
  if (issuer.includes('Stanford')) return <Mark file="stanford.png" />;
  if (issuer.includes('DeepLearning')) return <Mark file="deeplearning-ai.png" />;
  if (issuer.includes('Python')) return <Icon name="python" size={28} color="#3776ab" />;
  return <span className="mark" />;
}
