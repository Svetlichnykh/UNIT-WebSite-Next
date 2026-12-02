import { notFound } from "next/navigation";
import { Categories } from "@/data/categories";
import Feedback from "@/components/section/feedback";
import Title from "@/components/ui/title";
import Calculator from "@/components/calculator/Calculator";
import ProjectSingleSliderOne from "@/components/section/projectSingle/projectSingleSliderOne";
import ShopSlider from "@/components/section/shopSlider";
import { productData } from "@/lib/fackData/productData";
import Banner from "@/components/section/banner";
import React from "react";
import BannerCarousel from "@/components/banner-carousel/banner-carousel";
import SectionTitle from "@/components/ui/sectionTitle";
import OutlineSvgText from "@/components/ui/outlineSvgText";

export function generateStaticParams() {
  return Object.entries(Categories).flatMap(([slug, { houses }]) =>
    houses.map(({ slug: houseSlug }) => ({ slug, houseSlug })),
  );
}

export async function generateMetadata({ params }) {
  const { slug, houseSlug } = await params;

  const category = Categories[slug];

  if (!category) {
    return {};
  }

  const house = category.houses.find((item) => item.slug === houseSlug);

  if (!house) {
    return {};
  }

  return {
    title: house.project_seo_title,
    description: house.project_seo_descr,
    openGraph: {
      title: house.project_seo_title,
      description: house.project_seo_descr,
      images: [
        {
          url: house.bannerImages?.[0] || "/default-house-og-image.jpg",
        },
      ],
    },
  };
}

export default async function HousePage({ params }) {
  const { slug, houseSlug } = await params;

  const category = Categories[slug];

  if (!category) {
    notFound();
  }

  const house = category.houses.find((item) => item.slug === houseSlug);

  if (!house) {
    notFound();
  }

  const isReadyProject = Boolean(house.calculatorData);
  const projectDetails = [
    { label: "Спальни", value: house.project_bedrooms },
    { label: house.project_bathrooms === 1 ? "Санузел" : "Санузлы", value: house.project_bathrooms },
  ].filter(({ value }) => value > 0);

  return (
    <>
      <section className="blog-single overflow-hidden">
        <div>
          <BannerCarousel bannerImages={house.bannerImages} />
          <div className="container cont-spec">
            <div className="sm:grid lg:grid-cols-[65%_auto] sm:gap-[38px]">
              <div className="relative after:absolute sm:after:-left-12.5 after:-left-5 after:top-1/2 after:-translate-y-1/2 after:w-[1px] sm:after:h-[130%] after:h-[120%] after:bg-primary sm:ml-12.5">
                <div className="-translate-x-7 sm:-translate-x-15 2sm:-translate-x-8 md:-translate-x-14  text-primary-foreground [font-size:_clamp(48px,7vw,130px)] font-extrabold leading-110 xl:-translate-x-20 ">
                    <SectionTitle
                        sectionName={house.project_name}
                        sectionTitle={house.project_name}
                        no_line={true}
                        no_descr={true}

                    />
                </div>
                <span className="inline-block w-[300px] h-[1px] bg-primary"></span>
                <p className="text-2xl sm:text-3xl 2sm:text-4xl !leading-160 text-primary-foreground mt-[18px]">
                  {house.long_description ?? house.project_desc}
                </p>
              </div>
              <div className=" bg-primary py-5 sm:px-[45px] px-5 lg:-mt-[210px] z-30">
                <Title
                  title_text={house.small_description ?? "О проекте"}
                  className={
                    "text-secondary-foreground mt-10 2sm:text-6xl text-white"
                  }
                />
                <ul className="pb-7.5 pt-8 flex flex-wrap lg:flex-col gap-6">
                  {projectDetails.map(({ label, value }) => (
                    <li key={label} className="flex items-end gap-4 text-white">
                      <span className="w-[70px] text-center text-[76px] leading-none font-[family-name:var(--family)]">
                        {value}
                      </span>
                      <strong className="text-xl uppercase mb-1">{label}</strong>
                    </li>
                  ))}
                </ul>
                <div className="flex items-start gap-4 pb-7.5 text-white">
                  <div aria-hidden="true" className="shrink-0">
                    <OutlineSvgText
                      classnames="font-[family-name:var(--family)] stroke-white w-[70px] h-[76px]"
                      classnamesText="text-[76px]"
                      text="S"
                    />
                  </div>
                  <dl className="grid gap-1 text-base">
                    {house.project_areas.map(({ label, value }) => (
                      <div key={label} className="flex flex-wrap gap-x-2">
                        <dt>{label}</dt>
                        <dd className="whitespace-nowrap">{value}&nbsp;м²</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>
          </div>

          {isReadyProject ? (
            <>
              <Calculator calculatorData={house.calculatorData} />

              <Banner />
              <SectionTitle
                sectionName={"Фотогалерея"}
                sectionTitle={"Фотогалерея"}
                no_line={true}
              />
              <ProjectSingleSliderOne projectImgList={house.sliderImages} />
              <SectionTitle
                sectionName={"Состав дома"}
                sectionTitle={"Состав дома"}
                no_line={true}
              />
              <ShopSlider data={productData} />
            </>
          ) : (
            <>
              <p className="container pt-10 text-lg">Пример комплектации на базе МКЦ-06</p>
              <Calculator calculatorData={Categories["panel-houses"].houses.find(({ slug }) => slug === "mkc-06").calculatorData} demoProjectName={house.project_name} />
              <Feedback />
            </>
          )}
        </div>
      </section>
    </>
  );
}
