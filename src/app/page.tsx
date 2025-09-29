import { Suspense } from "react";

import { Header, ProductListing } from "@/components";

export default function Home() {
  return (
    <>
      <Header />

      <main className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Suspense
          fallback={
            <div className="flex items-center justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
          }
        >
          <ProductListing />
        </Suspense>
      </main>
    </>
  );
}
