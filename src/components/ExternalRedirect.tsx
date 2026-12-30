import { useEffect } from "react";

// Preserve existing bookmarks when a portfolio section moves to another site.
export function ExternalRedirect({ url }: { url: string }) {
  useEffect(() => {
    window.location.replace(url);
  }, [url]);

  return (
    <div className="contentPage">
      <h1>This portfolio has moved</h1>
      <p><a className="button secondary" href={url}>Continue to the separate portfolio</a></p>
    </div>
  );
}
