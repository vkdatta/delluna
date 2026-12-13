export const name="satellite-dish";
export const id="dl_86c47c89e43a465cb48d";
export const url=new URL("../icons/nature/space-landscape-fire/satellite-dish/satellite-dish.svg?v=21bc25d311f32b6a96a32e6e7171b8a78bda2dc8075e9b5e08647e9af09725f3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
