import { cn } from "@/lib/utils";

export default function ProposalDownload({ className }) {
  return (
    <a
      href="/commercial-proposal.pdf"
      download="Коммерческое-предложение-UNIT-DV.pdf"
      className={cn("inline-flex items-center justify-center whitespace-nowrap border-4 border-secondary bg-primary px-5 py-3 text-xl font-bold text-secondary-foreground transition-colors hover:bg-secondary hover:text-primary-foreground", className)}
    >
      Скачать КП
    </a>
  );
}
