// components/Logo.js

export function Logo() {
  return (
    <div className="flex items-center gap-3 group cursor-pointer">
      <img
        src="/sapanhos-logo.png"
        alt="Sapanhos Tech"
        className="h-12 w-auto md:h-14 transition-transform duration-300 group-hover:scale-105"
        onError={(e) => {
          // Se a imagem não carregar, esconde o <img> e deixa só o texto
          e.currentTarget.style.display = "none";
        }}
      />

      <span className="text-sm md:text-base font-semibold transition-colors duration-300">
        <span className="text-white">Sapanhos</span>{" "}
        <span className="text-[#C1121F] group-hover:text-[#E01B2B]">
          Tech
        </span>
      </span>
    </div>
  );
}
