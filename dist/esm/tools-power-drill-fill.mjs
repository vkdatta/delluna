export const name="tools-power-drill-fill";
export const id="dl_d203a8c04af77828dc0d";
export const url=new URL("../icons/tools-energy/hand-tools/tools-power-drill/tools-power-drill-fill.svg?v=0092eb24fb346a89af1dc3d15ec5cef5379b7b1bd37e69d62fb29f78ec84cee2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
