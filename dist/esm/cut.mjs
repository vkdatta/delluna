export const name="cut";
export const id="dl_d6bb4c14b0144f0692c1";
export const url=new URL("../icons/cut-copy-paste-delluna-weights/cut/cut.svg?v=80bfed080e7605161c1f75fd7d3fdde5b797ad66e3c5aa3522debb04261bd843",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
