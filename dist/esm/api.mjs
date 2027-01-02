export const name="api";
export const id="dl_11a94c0ae256133de818";
export const url=new URL("../icons/development/code/api/api.svg?v=754e5dec91cccad100d22c95f38d628c63312ac535d43e63a9c9fe459f54a13b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
