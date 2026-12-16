import { Sparkles } from 'lucide-react';
import { DOMAIN_LAYER } from '@domain/index';

export function App() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f4ecd8] p-6 text-[#231b15]">
      <section className="w-full max-w-xl border-2 border-[#231b15] bg-[#faf4e4] p-2 shadow-[6px_6px_0_#231b15]">
        <div className="border border-[#231b15]/70 px-8 py-10 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-[#231b15] bg-[#efe3c6]">
            <Sparkles className="h-5 w-5 text-[#7c5822]" aria-hidden="true" />
          </div>
          <p className="text-xs tracking-[0.28em] text-[#6d5943] uppercase">
            Plate I &middot; Atelier Edition
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-wide text-[#231b15]">
            Arcana Atelier
          </h1>
          <div className="mx-auto my-5 h-px w-32 bg-[#231b15]/40" />
          <p className="text-sm leading-relaxed text-[#4b3c2d]">
            Vintage engraving tarot reading table workspace initialized.
          </p>
          <p className="mt-4 text-xs tracking-wider text-[#6d5943] uppercase">
            Core Boundary: {DOMAIN_LAYER.label}
          </p>
        </div>
      </section>
    </main>
  );
}

export default App;
