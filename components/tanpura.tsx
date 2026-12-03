
import Image from "next/image";
import tanpuraImage from "./tanpura.png";

export default function Tanpura() {
  return (
    <div
      className="tanpura-art"
      role="img"
      aria-label="Ornate ivory engraving of a traditional four-string Carnatic tanpura, with floating musical notes."
    >
      <div className="tanpura-illustration">
        {/* Original tanpura artwork */}
        <Image
          src={tanpuraImage}
          alt="Traditional four-string Carnatic tanpura"
          className="tanpura-image"
          priority
          sizes="(max-width: 768px) 80vw, 390px"
        />

        {/* Resonance emanating from the resonator */}
        <div className="tanpura-resonance" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>

        {/* Continuously floating musical notes */}
        <div className="tanpura-notes" aria-hidden="true">
          <span>♪</span>
          <span>♫</span>
          <span>♬</span>
          <span>♩</span>
          <span>♪</span>
          <span>♫</span>
        </div>
      </div>

      <div className="tanpura-caption" aria-hidden="true">
        <span>SHRUTI</span>
        <span className="tanpura-caption-rule" />
        <span>THE SOUND OF MUSIC</span>
      </div>
    </div>
  );
}
