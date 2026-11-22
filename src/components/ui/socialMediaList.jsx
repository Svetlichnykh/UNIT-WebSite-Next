import Link from "next/link";
import React from "react";

const defaultLinks = [ "FB", "IN", "TW", "LI" ].map((label) => ({ label, href: "" }));

const SocialMediaList = ({ links = defaultLinks }) => (
  <ul className="flex items-center gap-7.5">
    {links.map(({ label, href }, index) => (
      <li key={label}>
        <Link
          href={href}
          className={`font-semibold text-lg hover-underline ${index < links.length - 1 ? 'relative after:contents-[""] after:absolute after:h-[20px] after:w-[1px] after:bg-black after:rotate-[22deg] after:top-1/2 after:-translate-y-1/2 after:right-[-15px]' : ""}`}
        >
          <span>{label}</span>
        </Link>
      </li>
    ))}
  </ul>
);

export default SocialMediaList;
