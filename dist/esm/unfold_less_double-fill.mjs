export const name="unfold_less_double-fill";
export const id="dl_d101a2d3c5f41436c9b1";
export const url=new URL("../icons/arrows/expand-collapse/unfold_less_double/unfold_less_double-fill.svg?v=71caa0e69c4a8181db11a2fa7cf678d4e6b2896f5eef16a9148adc51b54c318f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
