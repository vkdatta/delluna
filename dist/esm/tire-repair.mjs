export const name="tire-repair";
export const id="dl_3c4121e2bb3c0ee04755";
export const url=new URL("../icons/transport/cars-road/tire-repair/tire-repair.svg?v=5225bbe181593d2b361f5752baef64a64aae9521a605222a951a243e9afbdb17",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
