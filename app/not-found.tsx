import { Button } from "@/components/Button";
import { LocalizedText } from "@/components/LocalizedText";

export default function NotFound() {
  return (
    <div className="container-content flex min-h-[70vh] flex-col items-center justify-center py-16 text-center">
      <p className="font-mono text-sm font-semibold uppercase tracking-[0.16em] text-accent">404 · <LocalizedText en="Page not found" id="Halaman tidak ditemukan" /></p>
      <h1 className="mt-4 text-[36px] font-extrabold sm:text-[48px]"><LocalizedText en="Page not found" id="Halaman tidak ditemukan" /></h1>
      <p className="mt-4 max-w-md text-text-secondary"><LocalizedText en="The link may have changed or the page you are looking for is unavailable." id="Tautan mungkin sudah berubah atau halaman yang Anda cari tidak tersedia." /></p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button href="/"><LocalizedText en="Back to Home" id="Kembali ke Home" /></Button>
        <Button href="/projects" variant="secondary"><LocalizedText en="View projects" id="Lihat Projects" /></Button>
      </div>
    </div>
  );
}
