export const name="pest-control-rodent";
export const id="dl_e810c19911dcd5aa3655";
export const url=new URL("../icons/nature/animals-insects/pest-control-rodent/pest-control-rodent.svg?v=688e99aff8048bfcc4d162b97e7f52351ab0c5cf93e6e58a571d22d609152200",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
