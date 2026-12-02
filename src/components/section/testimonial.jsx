"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation } from "swiper/modules";
import "swiper/css";

import QuoteIcon from "@/assets/icons/quoteIcon";
import SectionTitle from "../ui/sectionTitle";
import ProgressAndNatigation from "../ui/progressAndNatigation";
import { cn } from "@/lib/utils";

const reviewsUrl = "https://2gis.ru/khabarovsk/firm/70000001061120093/tab/reviews";

const testimonialData = [
  {
    name: "Виктория Федосеева",
    review: "Заказали баню под ключ. Её поставили за несколько часов, затем подключили к сетям. Теперь пользуемся почти каждые выходные.",
  },
  {
    name: "Анна Сергеевна",
    review: "Заказали дом в другой город. Монтаж занял 11 дней, офис помог с оформлением. Уже обживаемся: дома тепло и уютно.",
  },
  {
    name: "Олежка Яковлев",
    review: "Выбрали ЮНИТ за готовую отделку. Пользуемся домом полгода, базовые функции умного дома работают хорошо.",
  },
  {
    name: "Сергей Миронов",
    review: "Заказали дом для родителей в Приморье. Вопросы решили удалённо, дом привезли с мебелью и помогли подключить к сетям.",
  },
  {
    name: "Анна Моисеева",
    review: "Помогли оформить ипотеку и сдали дом под ключ. Понравились панорамные окна и терраса. В доме тепло.",
  },
];
const Testimonial = ({ text_muted, bg_muted }) => {
  const pagination = {
    clickable: true,
    el: ".progressbar-pagination",
    type: "progressbar",
  };
  return (
    <section className="pt-20">
      <div className="container-fluid ">
        <SectionTitle
          sectionName={"Вы о нас"}
          sectionTitle={"Отзывы наших клиентов"}
          sectionDesc={
            "Каждый отзыв - это отдельная история, обязательная к просмотру"
          }
          bg_muted={bg_muted}
          text_muted={text_muted}
        />

        <div className="lg:pt-30 2sm:pt-20 pt-14">
          <Swiper
            spaceBetween={30}
            breakpoints={{
              0: {
                slidesPerView: 1,
              },
              700: {
                slidesPerView: 2,
              },
              1300: {
                slidesPerView: 3,
              },
            }}
            pagination={pagination}
            loop={true}
            modules={[Pagination, Navigation]}
            className=""
          >
            {testimonialData.map(({ name, review }) => {
              return (
                <SwiperSlide key={name}>
                  <div className="flex md:gap-6 gap-2">
                    <div className="text-secondary-foreground shrink-0" aria-hidden="true">
                      <QuoteIcon />
                    </div>
                    <div className="mt-16 min-w-0 flex-1">
                      <p
                        className={cn(
                          `text-lg leading-6 h-[72px] line-clamp-3 text-primary-foreground ${text_muted}`,
                        )}
                      >
                        {review}
                      </p>
                      <div className="relative after:absolute after:-left-5 after:top-0 after:w-[1px] after:h-full after:bg-primary ml-5 mt-6">
                        <h5
                          className={cn(
                            `text-primary-foreground font-extrabold leading-160 text-lg ${text_muted}`,
                          )}
                        >
                          {name}
                        </h5>
                        <a
                          href={reviewsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={cn("text-primary-foreground underline", text_muted)}
                        >
                          Отзывы в 2ГИС
                        </a>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              );
            })}
            <div className="container">
              <ProgressAndNatigation />
            </div>
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
