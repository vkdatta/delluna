export const name="line-end-circle";
export const id="dl_4ebb59979ab968b191a8";
export const url=new URL("../icons/shapes/lines-dots-patterns/line-end-circle/line-end-circle.svg?v=35cfb842f7be09578332aaac146888556feb39d9bc1fd705fb96dcdbbfc4d0f2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
