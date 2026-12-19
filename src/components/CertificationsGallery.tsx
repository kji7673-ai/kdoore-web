"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { X, ExternalLink } from "lucide-react";

export interface CertificationItem {
  id?: string | number;
  title?: string;
  name?: string;
  image?: string | { url?: string | null } | null;
}

export default function CertificationsGallery({ items }: { items: CertificationItem[] }) {
  const [selectedImage, setSelectedImage] = useState<{ url: string; name: string; id: string | number } | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedImage) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [selectedImage]);

  const closeDialog = () => {
    setSelectedImage(null);
  };

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {items.map((cert, idx) => {
          const cName = cert.title || cert.name || `인증서 ${idx + 1}`;
          const cImage =
            typeof cert.image === "object" && cert.image !== null && cert.image.url
              ? cert.image.url
              : typeof cert.image === "string" && cert.image.length > 0
                ? cert.image
                : `/certifications/${cert.id}`;
          const isRedBorderImg = cert.id === "2.png";
          const uniqueId = cert.id ?? idx;

          return (
            <button
              type="button"
              key={uniqueId}
              className="bg-white border border-gray-100 p-4 rounded-[18px] shadow-sm hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] motion-safe:hover:-translate-y-1 transition-all cursor-pointer group flex flex-col items-center relative text-left w-full"
              onClick={() => setSelectedImage({ url: cImage, name: cName, id: uniqueId })}
            >
              <span className="relative flex w-full aspect-[3/4] mb-4 overflow-hidden rounded-xl items-center justify-center bg-gray-50/50">
                <span
                  className="relative block w-full h-full"
                  style={isRedBorderImg ? { clipPath: "inset(2.5%)" } : undefined}
                >
                  <Image
                    src={cImage}
                    alt={cName}
                    fill
                    className={`motion-safe:transition-transform motion-safe:duration-700 ease-out motion-safe:group-hover:scale-[1.08] ${
                      isRedBorderImg ? "object-cover scale-[1.05]" : "object-contain"
                    }`}
                    unoptimized
                  />
                </span>

                {/* Premium Hover Overlay: Frosted Glass Pill */}
                <span className="pointer-events-none absolute inset-x-0 bottom-4 flex justify-center opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 motion-safe:transition-opacity duration-300 z-10">
                  <span className="inline-flex items-center gap-2 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full shadow-lg border border-white/50 text-apple-primary text-xs font-semibold motion-safe:translate-y-2 motion-safe:group-hover:translate-y-0 motion-safe:group-focus-visible:translate-y-0 motion-safe:transition-all duration-300">
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    상세보기
                  </span>
                </span>
              </span>
              <span className="block w-full text-[15px] font-bold text-gray-800 text-center leading-snug group-hover:text-apple-primary transition-colors">
                {cName}
              </span>
            </button>
          );
        })}
      </div>

      {/* Native Top-Layer Lightbox Modal */}
      <dialog
        ref={dialogRef}
        aria-labelledby="cert-dialog-title"
        onCancel={closeDialog}
        onClose={closeDialog}
        onClick={(e) => {
          if (e.target === dialogRef.current) {
            closeDialog();
          }
        }}
        className="m-auto w-[calc(100%-2rem)] max-w-3xl rounded-[24px] border-0 p-0 bg-white shadow-[0_20px_60px_rgba(0,0,0,0.3)] overflow-hidden backdrop:bg-black/60 backdrop:backdrop-blur-md"
      >
        {selectedImage && (
          <div className="flex flex-col overflow-hidden bg-white">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-4 sm:p-5 border-b border-gray-100 bg-white z-10">
              <h3 id="cert-dialog-title" className="text-[17px] font-bold text-gray-900 ml-2 tracking-tight">
                {selectedImage.name}
              </h3>
              <button
                type="button"
                aria-label="인증서 상세 창 닫기"
                onClick={closeDialog}
                className="inline-flex min-w-[44px] min-h-[44px] items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition-colors text-gray-700 hover:text-gray-900 cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Modal Body */}
            <div
              data-lenis-prevent
              className="relative w-full h-[65vh] max-h-[65dvh] overflow-auto bg-apple-canvas-parchment p-6 sm:p-8 flex items-center justify-center"
            >
              <div className="relative w-full h-full">
                <Image
                  src={selectedImage.url}
                  alt={selectedImage.name}
                  fill
                  className="object-contain drop-shadow-xl"
                  unoptimized
                />
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
