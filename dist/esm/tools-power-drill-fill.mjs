export const name="tools-power-drill-fill";
export const id="dl_d203a8c04af77828dc0d";
export const url=new URL("../icons/tools-energy/hand-tools/tools-power-drill/tools-power-drill-fill.svg?v=5660ea1ae0aa812055ab621abd8afd810dfcf07928976232212294d4d9213d7c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
