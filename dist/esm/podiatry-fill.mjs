export const name="podiatry-fill";
export const id="dl_e7ab29552d3d267272c8";
export const url=new URL("../icons/health-medical/anatomy-specialties/podiatry/podiatry-fill.svg?v=634630cf6d4cc66ca339bba06f38091da5548f4e957897c014f0a717d527522a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
