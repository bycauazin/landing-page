import { notFound } from "next/navigation";
import { getProject, projects } from "../../data/projects";
import AccessExpirationCase from "./access-expiration-case";
import CaseMotion from "./case-motion";
import CaseRail from "./case-rail";
import CourseAccessCase from "./course-access-case";
import DashboardSalesCase from "./dashboard-sales-case";
import ExportacaoDiariaCase from "./exportacao-diaria-case";
import FolderCreationCase from "./folder-creation-case";
import PlannerPowerBICase from "./planner-power-bi-case";
import ProjectView from "./project-view";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) return {};

  return {
    title: `${project.title} | Cauã`,
    description: project.description,
  };
}

// Todas as páginas de projeto recebem as mesmas animações (CaseMotion) e a barra
// lateral de seções (CaseRail). A key faz as duas recomeçarem ao trocar de projeto.
export default async function ProjectPage({ params }) {
  const { slug } = await params;
  return (
    <>
      <CaseMotion key={`motion-${slug}`} />
      <ProjectContent params={params} />
      <CaseRail key={`rail-${slug}`} />
    </>
  );
}

const caseComponents = {
  "atalho-acesso-cursos": CourseAccessCase,
  "criador-pastas-alunos": FolderCreationCase,
  "planner-power-bi": PlannerPowerBICase,
  "account-manager-exportacao-excel": ExportacaoDiariaCase,
  "account-manager-remocao-acesso": AccessExpirationCase,
  "dashboard-vendas": DashboardSalesCase,
};

async function ProjectContent({ params }) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) notFound();

  // Estudos de caso escritos à mão (cada um com a sua página).
  const Case = caseComponents[project.slug];
  if (Case) return <Case />;

  // Página gerada pelos dados (Cacau, nuCorre, o próprio portfólio) ou de projeto em desenvolvimento.
  return <ProjectView slug={slug} />;
}
