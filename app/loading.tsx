import { LocalizedText } from "@/components/LocalizedText";

export default function Loading() {
  return (
    <div className="container-content min-h-[60vh] py-16 sm:py-20 lg:py-24" aria-busy="true">
      <p className="sr-only" role="status">
        <LocalizedText en="Loading page" id="Memuat halaman" />
      </p>
      <div aria-hidden="true">
        <div className="skeleton h-4 w-32 rounded-full" />
        <div className="skeleton mt-5 h-12 w-full max-w-xl rounded-lg" />
        <div className="skeleton mt-4 h-5 w-full max-w-2xl rounded-full" />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((item) => (
            <div key={item} className="border-t border-border pt-5">
              <div className="skeleton aspect-[16/10] w-full rounded-lg" />
              <div className="skeleton mt-5 h-4 w-24 rounded-full" />
              <div className="skeleton mt-3 h-6 w-3/4 rounded-full" />
              <div className="skeleton mt-4 h-4 w-full rounded-full" />
              <div className="skeleton mt-2 h-4 w-5/6 rounded-full" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
