export const name="cut-duotone";
export const id="dl_c5d9f82041814d98af1d";
export const url=new URL("../icons/cut-copy-paste-delluna-weights/cut/cut-duotone.svg?v=65d20af1dc96f2d44772eaa3372c054395bf151b22c7a5e98ee143d75b3d3116",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
