import AboutOne from "@/components/section/about/aboutOne";
import BlogSlider from "@/components/section/blogSlider";
import Feedback from "@/components/section/feedback";
import Gallery from "@/components/section/gallery";
import BannerThree from "@/components/section/heroes/bannerThree";
import ProjectsSlider from "@/components/section/projectsSlider";
import ServicesSlider from "@/components/section/servicesSlider";
import Testimonial from "@/components/section/testimonial";
import VideoPortfolio from "@/components/section/videoPortfolio";
import Counter from "@/components/ui/counter";
import SectionTitle from "@/components/ui/sectionTitle";
import { blogData } from "@/lib/fackData/blogData";

export const metadata = {
  title: "Architronix -- Home-3",
  description: "Architronix is a next js and tailwind css website",
};
const articleTitles = [
  "Как взять ипотеку под свой дом",
  "Современные решения дизайна интерьера",
  "Какой дом лучше выбрать для семьи из 5 человек",
  "В какое время года лучше строить свой дом?",
];

const homeArticles = articleTitles.map((title, index) => ({
  id: blogData[index].id,
  thumb: blogData[index].thumb,
  date: "14 января 2024",
  title,
}));

const Home3 = () => {
  return (
    <>
      <BannerThree
        text={"Всего за 55 дней"}
        button={true}
        buttonText={"Выбрать дом"}
        buttonHref={"#house-types"}
        textArray={[
          "Свой  дом",
          "Своя  баня",
          "Под  ключ",
          "Без  стройки",
          "В  любой  сезон",
        ]}
        video={"/Main-video-banner.mp4"}
      />
      <AboutOne />
      <Counter />
      <Gallery />
      <VideoPortfolio />
      <ServicesSlider />

      {/* --------- start team section
      {<section className='pt-20'>
        <div className='container-fluid '>
          <SectionTitle
            sectionName={"Team"}
            sectionTitle={"Architects of Architronix"}
            sectionDesc={"Where Imagination Takes Flight, and Excellence Blossoms"}
            button_text={"All Architects"}
            link={"/team"}
          />
        </div>
        <div className='container lg:pt-[340px] 2sm:pt-20 pt-14'>
          <div className='grid lg:grid-cols-3 2sm:grid-cols-2 gap-7'>
            {
              teamData.slice(0, 3).map(({ id, img, name, position, social_link }) => <TeamCardOne key={id} img={img} name={name} position={position} social_link={social_link} prantCalss={"team-card"} cardVariants={cardSlideAnimation()} />)
            }
          </div>
        </div>
      </section>
       --------- start team section */}

      <ProjectsSlider />
      <Testimonial />

      {/* -------- blog slider start */}
      <section className="pt-20">
        <div className="container-fluid">
          <SectionTitle
            sectionName={"Блог"}
            sectionTitle={"Полезная информация"}
            sectionDesc={"Здесь Вы можете найти решение возникших вопросов"}
          />
        </div>
        <div className="container lg:pt-30 2sm:pt-20 pt-14">
          <BlogSlider data={homeArticles} linked={false} />
        </div>
      </section>
      {/* -------- blog slider end */}

      <Feedback />

      {/*<ShopSlider data={productData.slice(0, 5)} />*/}
    </>
  );
};

export default Home3;
