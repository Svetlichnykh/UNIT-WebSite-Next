"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import RightArrow from "@/assets/icons/rightArrow";
import ButtonFill from "../buttons/buttonFill";
import Link from "next/link";
import { staticBluarDataUrl } from "@/lib/staticBluarDataUrl";

const ProjectCardOne = ({
  order,
  position,
  project_area,
  details,
  project_desc,
  project_img,
  project_price,
  project_bedrooms,
  project_name,
  link,
  requestEstimate,
  imageVariants,
  cardVariants,
}) => {
  return (
    <div className="xl:max-w-[95%] w-full mx-auto relative overflow-hidden project-limiter">
      <div className="container">
        <div className="flex lg:flex-row flex-col items-center lg:pb-[170px] pb-25 ">
          <div className={`${order} lg:w-1/2 `}>
            <div
              className={`${position} w-full xl:max-w-[1100px] max-w-[800px] max-h-[700px] h-full`}
            >
              <motion.div
                initial="offscreen"
                whileInView="onscreen"
                variants={imageVariants}
                viewport={{ once: true, amount: 0 }}
              >
                <Image
                  src={project_img}
                  loading="lazy"
                  placeholder="blur"
                  blurDataURL={staticBluarDataUrl}
                  alt={project_name}
                  width={"4000"}
                  height={"2500"}
                  className=" h-full"
                />
              </motion.div>
            </div>
          </div>
          <motion.div
            initial="offscreen"
            whileInView="onscreen"
            variants={cardVariants}
            viewport={{ once: true, amount: 0 }}
            className="lg:w-1/2 lg:mt-[187px] relative z-[1]"
          >
            <div
              className={`bg-primary xl:px-16 px-8 xl:pt-[78px] pt-10 xl:pb-[58px] pb-7  `}
            >
              <h3 className="xl:text-5xl md:text-[40px] text-4xl font-extrabold leading-120 text-secondary-foreground pb-10">
                {project_name}
              </h3>
              <p className="text-secondary-foreground mb-7">{project_desc}</p>
              <ul className="mb-9">
                {details ? details.map(([label, value]) => (
                  <li key={label} className="flex flex-wrap items-center gap-x-2 mb-[6px] text-secondary-foreground">
                    <span className="inline-block font-extrabold min-w-32">{label}:</span>
                    <span className="font-medium">{value}</span>
                  </li>
                )) : (
                  <>
                    <li className="flex  items-center mb-[6px]">
                      <span className="inline-block font-extrabold min-w-32 text-secondary-foreground">
                        Площадь:
                      </span>
                      <span className="font-medium text-secondary-foreground">
                        {project_area.replace(".", ",")}&nbsp;м²
                      </span>
                    </li>
                    <li className="flex  items-center mb-[6px]">
                      <span className="inline-block font-extrabold min-w-32 text-secondary-foreground">
                        Спальни:
                      </span>
                      <span className="font-medium text-secondary-foreground">
                        {project_bedrooms >= 1 ? `${project_bedrooms} шт.` : "нет"}
                      </span>
                    </li>
                    <li className="flex  items-center mb-[6px]">
                      <span className="inline-block font-extrabold min-w-32 text-secondary-foreground">
                        Стоимость:
                      </span>
                      <span className="font-medium text-secondary-foreground">
                        {project_price ? `от ${project_price} ₽` : "По запросу"}
                      </span>
                    </li>
                  </>
                )}
              </ul>
              {requestEstimate ? (
                <a
                  href="about:blank"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 bg-secondary border-2 border-secondary px-5 sm:px-10 py-3 text-primary-foreground font-bold"
                >
                  Получить расчёт <RightArrow width="35" height="22" />
                </a>
              ) : (
                <Link href={link}>
                  <ButtonFill className="border-secondary text-primary-foreground hover:text-secondary-foreground after:left-0 after:bg-secondary">
                    Подробнее <RightArrow width="35" height="22" />
                  </ButtonFill>
                </Link>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ProjectCardOne;
