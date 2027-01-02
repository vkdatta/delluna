export const name="chrome-reader-mode";
export const id="dl_932fe77aa7d1b9386617";
export const url=new URL("../icons/brands/logos/chrome-reader-mode/chrome-reader-mode.svg?v=e9c9a55f919c2e12bc742696aa4ea59ea601cf22c639ddd25acf6cdae06b53a7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
