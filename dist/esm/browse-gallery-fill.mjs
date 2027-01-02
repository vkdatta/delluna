export const name="browse-gallery-fill";
export const id="dl_218d340cd1be8a4c6f02";
export const url=new URL("../icons/ui/windows-tabs/browse-gallery/browse-gallery-fill.svg?v=74167a1fa7a3ec5552dd0a6b75cc0826de1a5523f1f75c513b6447d5bd8b0451",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
