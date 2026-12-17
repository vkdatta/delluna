export const name="paw-print-bold";
export const id="dl_a701a8d6207f4d678c31";
export const url=new URL("../icons/nature/animals-insects/paw-print/paw-print-bold.svg?v=1b0b36d6e3b28f13bca16589b8221b14c8238eb5d13bd18f34a500e48fd7a463",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
