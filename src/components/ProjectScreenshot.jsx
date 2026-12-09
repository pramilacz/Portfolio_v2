import { useState } from "react";
import { Image as ImageIcon } from "lucide-react";

/**
 * Renders a real project screenshot from `src` with graceful fallback
 * to a clean neutral placeholder when the image file has not been added yet.
 */
export default function ProjectScreenshot({ src, alt, isDark = false }) {
  const [failedSrc, setFailedSrc] = useState(null);
  const showImage = Boolean(src) && failedSrc !== src;
  const expectedFile = src ? src.replace(/^\//, "public/") : "public/images/projects/";

  return (
    <div className={`work-card__media ${isDark ? "work-card__media--dark" : ""}`}>
      {showImage ? (
        <img
          src={src}
          alt={alt}
          className="work-card__media-img"
          loading="lazy"
          decoding="async"
          onError={() => setFailedSrc(src)}
        />
      ) : (
        <div
          className="work-card__placeholder"
          role="img"
          aria-label={`${alt} placeholder`}
        >
          <span className="work-card__placeholder-icon" aria-hidden="true">
            <ImageIcon size={22} strokeWidth={1.6} />
          </span>
          <span className="work-card__placeholder-label">Project screenshot</span>
          <span className="work-card__placeholder-path">{expectedFile}</span>
        </div>
      )}
    </div>
  );
}
