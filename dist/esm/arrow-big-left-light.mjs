export const name="arrow-big-left-light";
export const id="dl_c445e61d8950409f80f9";
export const url=new URL("../icons/delluna-arrows-6-weights/arrow-big-left/arrow-big-left-light.svg?v=0b25a1425e440b0ac194299e069dfec3e62ad7ff542f1b75f51cff29dd7795dc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
