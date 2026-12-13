export const name="contrast_circle-fill";
export const id="dl_d274d1ac09b170f7e524";
export const url=new URL("../icons/ui/display-theme/contrast_circle/contrast_circle-fill.svg?v=4440c69ff1bb24fce6dad7f9e398ad4fb26228c25da561f12cb538bfdf4bb490",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
