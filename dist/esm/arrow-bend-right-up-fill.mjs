export const name="arrow-bend-right-up-fill";
export const id="dl_a6bb7bfa98cb45f786f8";
export const url=new URL("../icons/arrows/straight/arrow-bend-right-up/arrow-bend-right-up-fill.svg?v=44cfd424ed5eb6c2889cd6efcdc24520a466218ba7c58a268d85ddc00d33ff37",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
