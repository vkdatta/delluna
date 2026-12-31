export const name="axe-light";
export const id="dl_fb080c8b0e9b45699823";
export const url=new URL("../icons/tools-energy/hand-tools/axe/axe-light.svg?v=46aa2b3f77252c641a46bac5b71e19e08f7505e74909685a3111bfbf0d49a3ab",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
