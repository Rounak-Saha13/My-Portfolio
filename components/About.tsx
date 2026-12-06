export default function About() {
  return (
    <section className="py-24" id="about">
      <div className="mx-auto max-w-[1080px] px-7">
        <p className="mb-2.5 font-mono text-[0.82rem] text-cyan">About</p>
        <div className="grid grid-cols-1 gap-12 md:grid-cols-[0.9fr_1.4fr]">
          <div className="flex flex-col gap-4.5 gap-y-4">
            <div>
              <b className="cyan-text block font-display text-2xl">2 yrs</b>
              <span className="text-sm text-muted">
                Building production MERN apps
              </span>
            </div>
            <div>
              <b className="cyan-text block font-display text-2xl"> 6 </b>
              <span className="text-sm text-muted">
                Shipped full-stack projects
              </span>
            </div>
            <div>
              <b className="cyan-text block font-display text-2xl">Kolkata</b>
              <span className="text-sm text-muted">
                India, open to remote work
              </span>
            </div>
          </div>
          <p className="max-w-[62ch] text-[1.04rem] text-[#D9D2EE]">
           I&apos;m a full-stack developer working mainly in the MERN stack, with
            Python, SQL and AI integrations alongside it. Because I&apos;m open
            to different paths, I keep a separate resume for each: Full-Stack,
            Data Analyst, Python Developer, AI Engineer and Service Desk. Across
            all of them I care most about the parts users never see: clean data
            models, sane auth, and APIs that hold up.
          </p>
        </div>
      </div>
    </section>
  );
}
