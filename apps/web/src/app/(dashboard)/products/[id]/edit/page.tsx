"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@borderless/ui/components/button";
import { ArrowLeft, Loader2 } from "lucide-react";

export default function EditProductPage({ params }) {
  const router = useRouter();

  useEffect(() => {
    router.push("/dashboard/products/new?edit=true");
  }, [router]);

  return (
    <div className="flex items-center justify-center min-h-[400px]">
      <div className="text-center">
        <Loader2 className="h-8 w-8 animate-spin text-black mx-auto mb-4" aria-hidden="true" />
        <p className="text-gray-600">Cargando editor...</p>
        <Button variant="outline" className="mt-4" onClick={() => router.back()}>
          <ArrowLeft className="h-4 w-4 mr-2" aria-hidden="true" />
          Volver
        </Button>
      </div>
    </div>
  );
}