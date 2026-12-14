import { ImageResponse } from "next/og";

export const alt = "Lilainie Adjei-Addo | Curious about the people who don't come back.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

async function loadGoogleFont(family: string, text: string) {
  const url = `https://fonts.googleapis.com/css2?family=${family}&text=${encodeURIComponent(text)}`;
  const css = await (await fetch(url)).text();
  const resource = css.match(/src: url\((.+)\) format\('(opentype|truetype)'\)/);
  if (resource) {
    const response = await fetch(resource[1]);
    if (response.status === 200) return await response.arrayBuffer();
  }
  throw new Error("failed to load font data");
}

export default async function Image() {
  const grotesk = await loadGoogleFont(
    "Familjen+Grotesk:wght@700",
    "Curious about the people who don't come Lilainie Adjei-Addo / Toronto",
  );
  const serif = await loadGoogleFont("Instrument+Serif:ital@1", "back.");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#ffffff",
          padding: "72px",
          fontFamily: "Grotesk",
          color: "#0e0e0e",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: 72,
            top: 72,
            width: 220,
            height: 220,
            borderRadius: 220,
            background: "linear-gradient(180deg, #f4f5f7 0%, #8b9099 40%, #16171a 75%, #e0461f 100%)",
          }}
        />
        <p style={{ margin: 0, fontSize: 26, letterSpacing: "0.06em", color: "#6b6762" }}>
          Lilainie Adjei-Addo / Toronto
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", maxWidth: 900 }}>
          <span style={{ fontSize: 104, lineHeight: 0.95, letterSpacing: "-0.04em", marginRight: 26 }}>
            Curious about the people who don&apos;t come
          </span>
          <span
            style={{
              fontFamily: "Serif",
              fontStyle: "italic",
              fontSize: 118,
              lineHeight: 0.95,
              color: "#e0461f",
            }}
          >
            back.
          </span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Grotesk", data: grotesk, style: "normal", weight: 700 },
        { name: "Serif", data: serif, style: "italic", weight: 400 },
      ],
    },
  );
}
