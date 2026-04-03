/** Map @giphy/js-fetch-api failures to a clear UI message */
export function messageFromGiphyError(err, fallback = "Request failed") {
  const raw = err?.message ?? String(err ?? "");
  if (/unauthorized/i.test(raw)) {
    return "Giphy API key is missing or invalid. Put your key in .env as VITE_GIPHY_KEY, then restart npm run dev. Create one at developers.giphy.com/dashboard.";
  }
  return raw || fallback;
}
