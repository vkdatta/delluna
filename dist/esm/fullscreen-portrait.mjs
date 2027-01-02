export const name="fullscreen-portrait";
export const id="dl_f02ca7d7dbb1a0bbd39c";
export const url=new URL("../icons/arrows/expand-collapse/fullscreen-portrait/fullscreen-portrait.svg?v=ab602fbe6600d4159343440b6c48cee3d68bbaa622699c98bd63ba29fb2fb33d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
