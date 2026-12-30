import { PageHeader } from "../components/PageHeader";
import { ResumeList } from "../components/lists/ResumeList";

const cvDownloads = [
  { label: "English PDF", filename: "Carlo_Barone_Programming_CV_EN.pdf" },
  { label: "Svenska PDF", filename: "Carlo_Barone_Programming_CV_SV.pdf" },
];

export function ResumePage() {
  return (
    <div className="contentPage">
      <PageHeader
        eyebrow="Experience"
        title="Résumé"
        intro="My work in frontend development, UX, interaction design, research and teaching."
      />
      <ResumeList />

      <section className="cvDownloads" aria-labelledby="cv-downloads-title">
        <p className="eyebrow">CV downloads</p>
        <h2 id="cv-downloads-title">Frontend &amp; UX CV</h2>
        <p className="cvDownloadsIntro">
          React, TypeScript, product development and interaction design.
          Available in English and Swedish.
        </p>
        <div className="cvDownloadActions">
          {cvDownloads.map((download) => (
            <a
              key={download.filename}
              className="button secondary"
              href={`${import.meta.env.BASE_URL}cv/${download.filename}`}
              download
              aria-label={`Download Frontend & UX CV in ${download.label}`}
            >
              {download.label}
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
