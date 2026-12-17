export const name="arrow-square-out";
export const id="dl_4ea9ba8b9e534e70a1b1";
export const url=new URL("../icons/arrows/in-circle-square/arrow-square-out/arrow-square-out.svg?v=8610e8f5c7d4952ae1ada34ef56fa7cbab1780bc85f25a5c9482b74144790fc8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
