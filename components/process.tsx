

type Step = {
  number: number;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  imageSide: "left" | "right";
};

const steps: Step[] = [
  {
    number: 1,
    title: "The Blueprint (Your Gene in a Plasmid)",
    description:
      'First, we need the "instructions" for making our protein. These instructions are a piece of DNA called a gene. We insert this gene into a small, circular piece of DNA called a plasmid. The plasmid is like a delivery truck that carries the gene into the bacteria.',
    image: "/step1-plasmid.png",
    imageAlt: "Colorful circular plasmid DNA diagram",
    imageSide: "left",
  },
  {
    number: 2,
    title: "The Cloning Workhorse (DH5alpha)",
    description:
      "We need to get our plasmid (with the gene inside) into bacteria. We use a special strain of E. coli called DH5alpha for this step.",
    image: "/step2-dh5alpha.png",
    imageAlt: "DH5α E. coli bacteria illustration",
    imageSide: "right",
  },
  {
    number: 3,
    title: "The Protein Factory (BL21)",
    description:
      'After creating lots of DH5alpha bacteria, we need a special "factory" to make the protein. That\'s where another strain of E. coli called BL21 comes in.',
    image: "/step3-bl21.png",
    imageAlt: "BL21 (DE3) Escherichia coli bacteria illustration",
    imageSide: "left",
  },
  {
    number: 4,
    title: 'Turning on the "Factory" (Induction)',
    description:
      'We add a special chemical called IPTG to tell the BL21 cells to start making the protein. This acts as a "start" button, turning on the protein-making machinery inside the bacteria.',
    image: "/step4-iptg.png",
    imageAlt: "IPTG chemical solution in tube",
    imageSide: "right",
  },
  {
    number: 5,
    title: "Collecting the Product (Harvesting and Lysis)",
    description:
      'After the BL21 cells have made the protein, we collect them and break open (or "lyse") the cells to release the protein.',
    image: "/step5-lysis.png",
    imageAlt: "Lysis bacteria illustration",
    imageSide: "left",
  },
];

const frankRuhl: React.CSSProperties = {
  fontFamily: "'Frank Ruhl Libre', Georgia, serif",
};

export function Process() {
  return (
    <section id="process" className="w-full py-16 lg:py-20">
      {/* ── Header + Intro ── */}
      <div className="mx-auto w-full max-w-[1440px] px-8 lg:px-32">
        {/* Section label */}
        <p
          className="mb-4 text-center text-[24.69px] leading-[30px] text-black"
          style={{ fontFamily: "Inter, sans-serif", fontWeight: 400 }}
        >
          HOW DO WE BUILD PROTEINS ?
        </p>

        {/* Bold intro */}
        <p
          className="mx-auto mb-4 max-w-[1290px] text-center text-[34px] leading-[41px] text-black"
          style={{ fontFamily: "Inter, sans-serif", fontWeight: 700 }}
        >
          Making proteins in a lab isn&apos;t magic—it&apos;s smart science! Using plasmids and{" "}
          <em>E. coli</em>, scientists turn bacteria into tiny factories to produce useful proteins
          like insulin and enzymes.
        </p>

        {/* Sub-description */}
        <p
          className="mx-auto mb-16 max-w-[1120px] text-center text-[24.69px] leading-[30px] text-black"
          style={{ fontFamily: "Inter, sans-serif", fontWeight: 400 }}
        >
          Imagine you want to make a specific toy car. You need the blueprints for that car, the
          factory to build it, and workers to assemble it. In protein expression, here&apos;s how
          we do it:
        </p>
      </div>

      {/* ── Steps 1–5 ── */}
      <div className="mx-auto w-full max-w-[1440px] px-8 lg:px-32">
        <div className="flex flex-col gap-20">
          {steps.map((step) => (
            <div
              key={step.number}
              className={`flex flex-col items-center gap-8 lg:items-center lg:gap-[9%] ${
                step.imageSide === "left" ? "lg:flex-row" : "lg:flex-row-reverse"
              }`}
            >
              {/* Image column (~40% width) */}
              <div className="flex w-full shrink-0 flex-col items-center lg:w-[40%]">
               
               
                <img
                  src={step.image}
                  alt={step.imageAlt}
                  className="max-h-[467px] w-full object-contain"
                />
              </div>

              {/* Text column (~51% width) */}
              <div
                className={`w-full flex-1 ${
                  step.imageSide === "right" ? "text-right" : "text-left"
                }`}
              >
                <h3
                  className="mb-[9px] text-[24px] font-extrabold leading-[31px] text-black"
                  style={frankRuhl}
                >
                  STEP {step.number} - {step.title}
                </h3>
                <p
                  className="text-[18px] leading-[22px] text-black"
                  style={{ fontFamily: "Inter, sans-serif", fontWeight: 400 }}
                >
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* ── Step 6 – text only, left side, right-aligned ── */}
        <div className="mt-20 max-w-[574px] text-right">
          <h3
            className="mb-[9px] text-[24px] font-extrabold leading-[31px] text-black"
            style={frankRuhl}
          >
            STEP 6 - Cleaning Up (Purification)
          </h3>
          <p
            className="text-[18px] leading-[22px] text-black"
            style={{ fontFamily: "Inter, sans-serif", fontWeight: 400 }}
          >
            Finally, we need to purify the protein, separating it from the other proteins made by
            the bacteria. This is a more advanced step that involves using special tools like
            chromatography.
          </p>
        </div>
      </div>
    </section>
  );
}
