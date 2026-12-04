/** Loading — سبک و منطبق با پالت استودیو (لوگوی تپنده) */
export default function Loading() {
  return (
    <div
      style={{
        minHeight: "60svh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "1.6rem",
      }}
    >
      { }
      <img
        src="/uploads/logo-mark.png"
        alt="استودیو عیار"
        width={56}
        height={56}
        style={{ opacity: 0.7, animation: "bpulse 1.6s ease-in-out infinite" }}
      />
    </div>
  );
}
