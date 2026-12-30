import Image from "next/image";

export const partners = [
  { file: "iapm", name: "Indian Association of Pathologists and Microbiologists", alt: "Indian Association of Pathologists and Microbiologists", width: 353, height: 350 },
  { file: "iamm", name: "International Academy of Pathology", alt: "International Academy of Pathology", width: 447, height: 447 },
  { file: "snmc", name: "Sarojini Naidu Medical College, Agra", alt: "Sarojini Naidu Medical College", width: 200, height: 200 },
];

export function ConferenceMark() {
  return (
    <Image className="conference-mark" src="/assets/logos/apcon-logo.jpg" alt="APCON 2027 Platinum Jubilee" width={1122} height={876} unoptimized loading="eager" />
  );
}

export function PartnerMarks() {
  return (
    <div className="partner-marks" role="group" aria-label="Partner institutions">
      {partners.map(({ file, alt, width, height }) => (
        <Image key={file} src={`/assets/logos/${file}.jpg`} alt={alt} width={width} height={height} unoptimized loading="eager" />
      ))}
    </div>
  );
}
