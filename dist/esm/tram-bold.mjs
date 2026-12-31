export const name="tram-bold";
export const id="dl_1b060d09509384e60a9a";
export const url=new URL("../icons/transport/public-transit/tram/tram-bold.svg?v=70c91e2620cf76aefd6d46e30b765b29ee8bc4b31ff08f3fa8eb48b9803abda0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
