

const glossaryTerms = ["Gene", "Protein", "Plasmid", "E. coli"] as const;

export function Bottom() {
  return (
    <section className="w-full pb-16 lg:pb-20">
      <div className="mx-auto w-full max-w-[1440px] px-8">

        {/* CTA button — 543×52px, border-radius 28px */}
        <div className="mb-12 flex justify-center">
          <a
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded-[28px] bg-white px-10 text-[20px] leading-[24px] text-black transition "
            style={{
              fontFamily: "Inter, sans-serif",
              fontWeight: 400,
              border: "1.5px solid #000000",
              width: "543px",
              height: "52px",
              maxWidth: "100%",
            }}
          >
            
          </a>
        </div>

        {/* Quick Glossary */}
        <div>
          <h2
            className="mb-8 text-center text-[28px] leading-[34px] text-black"
            style={{ fontFamily: "Inter, sans-serif", fontWeight: 700 }}
          >
            🧬 Quick Glossary
          </h2>

          {/* 2×2 grid — cards are white bg, 1px solid #000, border-radius 15px */}
          <div
            className="grid grid-cols-2"
            style={{ gap: "23px 53px" }}
          >
            {glossaryTerms.map((term) => (
              <div
                key={term}
                className="flex items-center justify-center bg-white text-[18px] text-black"
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontWeight: 700,
                  lineHeight: "22px",
                  height: "70.49px",
                  border: "1px solid #000000",
                  borderRadius: "15px",
                }}
              >
                {term}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
