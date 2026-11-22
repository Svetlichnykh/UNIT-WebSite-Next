import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProposalDownload from "@/components/ui/proposalDownload";
import { projectsData } from "@/lib/fackData/projectsData";

export function generateStaticParams() {
  return projectsData.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = projectsData.find((item) => item.slug === slug);
  if (!project) return {};

  return {
    title: `${project.project_name} | UNIT DV`,
    description: project.project_desc,
  };
}

export default async function OtherProjectPage({ params }) {
  const { slug } = await params;
  const project = projectsData.find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <main className="container py-12 lg:py-20">
      <Link href="/project-archive" className="hover-underline font-bold">Другие проекты</Link>
      <h1 className="mb-8 mt-4 break-words text-3xl font-extrabold md:text-6xl">{project.project_name}</h1>
      <div className="grid items-start gap-8 lg:grid-cols-[3fr_2fr]">
        <Image src={project.project_img} alt={project.project_name} priority className="h-auto w-full" />
        <div className="bg-primary p-6 text-secondary-foreground sm:p-9">
          <p className="mb-6 text-lg leading-relaxed">{project.project_desc}</p>
          <dl className="grid grid-cols-2 gap-5">
            {[
              ["Вместимость", project.client],
              ["Этажность", project.area],
              ["Площадь", project.project_year],
              ["Направление", project.project_type],
            ].map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd className="font-extrabold">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <section className="mt-12 max-w-3xl">
        <h2 className="mb-4 text-3xl font-extrabold">Что можно адаптировать</h2>
        <p className="mb-6 text-lg leading-relaxed">
          На основе этой концепции можно обсудить планировку помещений, отделку фасада и состав инженерных систем. Размеры здания и расположение входов уточняются под участок и сценарий использования.
        </p>
        <div className="flex flex-wrap gap-4">
          <ProposalDownload />
          <Link href="/contact" className="inline-flex items-center bg-secondary px-5 py-3 text-xl font-bold text-primary-foreground hover:underline">Обсудить проект</Link>
        </div>
      </section>
    </main>
  );
}
