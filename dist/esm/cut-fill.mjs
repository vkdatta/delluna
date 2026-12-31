export const name="cut-fill";
export const id="dl_6af1d6b473724f259fd1";
export const url=new URL("../icons/cut-copy-paste-delluna-weights/cut/cut-fill.svg?v=9df08a760ffaf96f095ed81030fe8681754ea5f0adace3c951939642421750e7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
