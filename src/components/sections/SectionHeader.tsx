export const SectionHeader = ({
  title,
  eyebrow,
  description,
}: {
  title?: string;
  eyebrow: string;
  description?: string;
}) => {
  return (
    <>
      {/* Eyebrow gradient stays same */}
      <div className="flex justify-center">
        <p className="uppercase font-semibold tracking-widest text-center 
          bg-gradient-to-r from-emerald-300 to-sky-400 bg-clip-text text-transparent">
          {eyebrow}
        </p>
      </div>

      {/* Title → uses foreground token */}
      <h2 className="font-serif text-3xl md:text-5xl text-center mt-6 text-[--foreground]">
        {title}
      </h2>

      {/* Description → softer foreground */}
      <p className="text-center md:text-lg lg:text-xl mt-4 max-w-md mx-auto text-[color-mix(in srgb, var(--foreground) 70%, transparent)]">
        {description}
      </p>
    </>
  );
};
