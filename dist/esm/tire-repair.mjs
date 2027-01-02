export const name="tire-repair";
export const id="dl_3c4121e2bb3c0ee04755";
export const url=new URL("../icons/transport/cars-road/tire-repair/tire-repair.svg?v=fc7ccb08546f259b538c15e5afa25dbecce47611aea0cbe10d02b3450f895529",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
