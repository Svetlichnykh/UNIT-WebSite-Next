import Link from "next/link";
import Image from "next/image";
import { catalogLinks, phone, phoneHref, whatsapp } from "@/data/site";
import SocialMediaList from "./ui/socialMediaList";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className=" container-fluid  mx-auto ">
      <div className=" bg-[#DDDDDD] ">
        <div className="container">
          <div className="grid lg:grid-cols-3 grid-cols-1 items-center pt-[100px] pb-20">
            <div>
              <Link href="/" className="text-primary-foreground">
                <Image src="/UnitLogoTwo.png" alt="UNIT DV" height={84} width={123} className="h-[84px] w-auto object-contain" />
              </Link>
              <h5 className="font-[family-name:var(--family)] xl:text-2xl text-xl font-semibold text-primary-foreground leading-160 pt-2.5 pb-3">
                Загородные дома и бани
              </h5>
              <SocialMediaList links={[{ label: "WhatsApp", href: whatsapp }]} />
            </div>
            <div className="mt-12 lg:mt-0 flex gap-x-10">
              <span className="h-[198px] w-[1px] bg-primary block my-2.5"></span>
              <div>
                <h5 className="font-[family-name:var(--family)] text-2xl font-extrabold block text-primary-foreground leading-160 ">
                  Каталог домов
                </h5>
                <span className="w-[99px] h-[1px] bg-primary block my-2.5"></span>
                <div className="">
                  <p className="text-xl font-bold text-primary-foreground">
                    <Link href={`/category/${catalogLinks[0].slug}`}>{catalogLinks[0].title}</Link>
                  </p>
                  <p className="text-lg text-primary-foreground">
                    <Link href={`/category/${catalogLinks[1].slug}`}>{catalogLinks[1].title}</Link>
                  </p>
                  <p className="text-lg  text-primary-foreground">
                    <Link href={`/category/${catalogLinks[2].slug}`}>{catalogLinks[2].title}</Link>
                  </p>
                </div>
                <div className="mt-[17px]">
                  <Link href="/project-archive" className="text-lg block text-primary-foreground hover-underline">
                    Другие проекты
                  </Link>
                  <Link href="/contact" className="text-lg block text-primary-foreground hover-underline">
                    Обсудить проект
                  </Link>
                </div>
              </div>
            </div>
            <div className="mt-12 lg:mt-0 flex gap-x-10">
              <span className="h-[198px] w-[1px] bg-primary block my-2.5"></span>
              <div>
                <h5 className="font-[family-name:var(--family)] text-2xl font-extrabold inline-block text-primary-foreground leading-160 ">
                  Контакты UNIT DV
                </h5>
                <span className="w-[99px] h-[1px] bg-primary block my-2.5"></span>
                <div className="mt-[18px]">
                  <p className="text-xl font-bold text-primary-foreground">
                    UNIT DV
                  </p>
                  <p className="text-lg text-primary-foreground">
                    Подбор проекта и комплектации
                  </p>
                  <p className="text-lg  text-primary-foreground">
                    Доставка и монтаж
                  </p>
                </div>
                <div className="mt-[17px]">
                  <Link
                    href={phoneHref}
                    className="text-lg block text-primary-foreground hover-underline"
                  >
                    <span>{phone}</span>
                  </Link>
                  <Link
                    href={whatsapp}
                    className="text-lg block text-primary-foreground hover-underline"
                  >
                    <span>Написать в WhatsApp</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
          <hr className="bg-pritext-primary-foreground" />
          <div className="py-8 lg:flex justify-between items-center">
            <span className="text-sm text-primary-foreground block">
              Проектирование и производство домов
            </span>
            <span className="text-sm text-primary-foreground block mt-3 lg:mt-0">
              &copy; {currentYear}, UNIT DV
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
