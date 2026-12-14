// Each number encodes a five-pixel row of the monitor's display lettering.
const glyphs = {
  G: [15,16,16,23,17,17,15], A: [14,17,17,31,17,17,17],
  K: [17,18,20,24,20,18,17], U: [17,17,17,17,17,17,14],
  O: [14,17,17,17,17,17,14], I: [31,4,4,4,4,4,31],
  R: [30,17,17,30,20,18,17],
}
export default function Wordmark() {
  return <h1 aria-label="Gakuo Kairu">
    <svg aria-hidden="true" viewBox="0 0 65 7" fill="currentColor">
      {[...'GAKUO KAIRU'].map((letter, i) =>
        glyphs[letter]?.map((bits, y) =>
          [0,1,2,3,4].map(x => bits & (16 >> x)
            ? <rect key={x} x={6*i+x} y={y} width="1.01" height="1.01" /> : null)))}
    </svg>
  </h1>
}
