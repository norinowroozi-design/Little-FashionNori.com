"use client";

export default function TeamModal({
  person,
  onClose,
}: {
  person: any;
  onClose: () => void;
}) {
  if (!person) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-3 sm:p-5"
      onClick={onClose}
    >
      {/* Modal */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[95vh] w-full max-w-200 overflow-y-auto rounded-md bg-white"
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-10 text-4xl font-light text-gray-500 transition hover:text-orange-500 sm:right-8 sm:top-8 sm:text-5xl"
        >
          ×
        </button>

        {/* Top section */}
        <div className="flex min-h-55 flex-col items-center justify-center border-b border-gray-200 px-4 py-12 sm:h-85 sm:px-6 sm:py-0">
          <h2 className="text-center text-2xl font-bold text-black sm:text-4xl">
            {person.fullName}
          </h2>

          <p className="mt-2 text-center text-lg font-semibold text-gray-500 sm:text-2xl">
            {person.role}
          </p>
        </div>

        {/* Bottom section */}
        <div className="px-6 py-8 sm:px-10 sm:py-16 md:px-20">
          <h3 className="mb-8 max-w-4xl text-lg font-bold leading-relaxed text-black sm:mb-10 sm:text-2xl">
            {person.title}
          </h3>

          {/* Two columns */}
          <div className="grid grid-cols-1 gap-6 text-base leading-relaxed text-gray-500 sm:gap-10 sm:text-xl md:grid-cols-2">
            <p>{person.text1}</p>
            <p>{person.text2}</p>
          </div>

          {/* Social links */}
          <div className="mt-10 flex flex-wrap items-center gap-4 text-sm text-gray-600 sm:mt-12 sm:gap-6 sm:text-base">
            <h4 className="font-bold text-gray-800">Where to find?</h4>

            <a href="#" className="transition hover:text-orange-500">
              YouTube
            </a>

            <a href="#" className="transition hover:text-orange-500">
              WhatsApp
            </a>

            <a href="#" className="transition hover:text-orange-500">
              Instagram
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
