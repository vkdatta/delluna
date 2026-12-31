export const name="align-left-bold";
export const id="dl_a5e8f3742f7b4f1daa82";
export const url=new URL("../icons/ui/alignment-distribution/align-left/align-left-bold.svg?v=dcae6ce0e634a7ff0bca9a151d1d0767d1333828aa542e8fac9dc213a47f65b4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
