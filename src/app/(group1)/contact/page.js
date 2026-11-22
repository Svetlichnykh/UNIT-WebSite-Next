import Image from "next/image";

import { redirect } from "next/navigation";
import { phone, phoneHref, whatsapp } from "@/data/site";
import SectionTitle from "@/components/ui/sectionTitle";
import InputFiled from "@/components/ui/inputFiled";
import TextAreaFiled from "@/components/ui/textAreaFiled";
import RightArrow from "@/assets/icons/rightArrow";
import from_img from "@/assets/images/contact-image.jpg";
import ButtonOutline from "@/components/ui/buttons/buttonOutline";

export const metadata = {
  title: "Контакты | UNIT DV",
  description: "Обсудите проект дома, комплектацию и монтаж с UNIT DV.",
};

async function prepareMessage(formData) {
  "use server";

  const message = [
    "Здравствуйте! Хочу обсудить проект.",
    `Имя — ${formData.get("text")}`,
    `Телефон — ${formData.get("tel")}`,
    `Email — ${formData.get("email")}`,
    formData.get("message"),
  ].join("\n");
  redirect(`${whatsapp}?text=${encodeURIComponent(message)}`);
}

const Contact = () => {
  return (
    <>
      {/* ------ address and map start */}
      <section>
        <div className="container-fluid ">
          <SectionTitle
            sectionName={"Контакты"}
            sectionTitle={"Обсудим ваш проект"}
            sectionDesc={"Расскажите нам о выбранной модели и вашем участке."}
          />
        </div>
        <div className="container lg:pt-30 2sm:pt-20 pt-14">
          <div className="grid lg:grid-cols-[32%_auto]">
            <div className="grid lg:grid-cols-1 2sm:grid-cols-2 grid-cols-1 gap-y-6">
              <div className="space-y-3">
                <h3 className="text-2xl font-bold">UNIT DV</h3>
                <a className="block hover-underline" href={phoneHref}>{phone}</a>
                <a className="block hover-underline" href={whatsapp}>Написать в WhatsApp</a>
              </div>
            </div>
            <div className="w-full max-h-[392px] lg:sticky lg:top-20 z-[1] mt-16 lg:mt-0"></div>
          </div>
        </div>
      </section>
      {/* ------ address and map end */}

      {/* ------ contact form start */}
      <section>
        <div className="container-fluid ">
          <SectionTitle
            sectionName={"Сообщение"}
            sectionTitle={"Напишите нам"}
            sectionDesc={"Форма подготовит сообщение для WhatsApp."}
          />
        </div>
        <div className="container lg:pt-30 2sm:pt-20 pt-14">
          <div className="grid lg:grid-cols-2 gap-5">
            <Image
              src={from_img}
              loading="lazy"
              placeholder="blur"
              alt="contact-form"
              className="w-full h-auto"
            />
            <form action={prepareMessage}>
              <InputFiled
                placeholderc={"Ваше имя"}
                type={"text"}
                className={"mb-[13px]"}
              />
              <div className="flex sm:flex-row flex-col gap-x-5">
                <InputFiled
                  placeholderc={"Ваш телефон"}
                  type={"tel"}
                  className={"mb-[13px]"}
                />
                <InputFiled
                  placeholderc={"Ваш email"}
                  type={"email"}
                  className={"mb-[13px]"}
                />
              </div>
              <TextAreaFiled
                name="message"
                placeholder={"Коротко расскажите о проекте"}
                className={"min-h-[223px] mb-[13px]"}
              />
              <div className="flex justify-end">
                <ButtonOutline>
                  Продолжить в WhatsApp <RightArrow height={"22"} width={"35"} />
                </ButtonOutline>
              </div>
            </form>
          </div>
        </div>
      </section>
      {/* ------ contact form end */}

    </>
  );
};

export default Contact;
