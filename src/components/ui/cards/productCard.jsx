import Image from "next/image";
import { cn } from "@/lib/utils";
import { staticBluarDataUrl } from "@/lib/staticBluarDataUrl";

const ProductCard = ({ product_img, product_name, price, text_muted }) => (
  <article>
    <Image
      src={product_img}
      loading="lazy"
      placeholder="blur"
      blurDataURL={staticBluarDataUrl}
      alt={product_name}
      className="w-full h-full max-h-[506px] object-cover"
    />
    <div className="mt-[21px]">
      <h4 className={cn("text-2xl font-semibold text-primary-foreground leading-160", text_muted)}>
        {product_name}
      </h4>
      <p className={cn("text-2xl text-primary-foreground", text_muted)}>{price}</p>
    </div>
  </article>
);

export default ProductCard;
