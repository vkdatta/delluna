export const name="undereye";
export const id="dl_9e60f24d5550048f8c8f";
export const url=new URL("../icons/health-medical/anatomy-specialties/undereye/undereye.svg?v=0a2f17d165cd86d36139accc0d4dbb88e8d4b0c4709fbaafbbe394799d63eb92",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
