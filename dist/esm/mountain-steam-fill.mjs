export const name="mountain-steam-fill";
export const id="dl_c2cb53e74c3cd41d7a58";
export const url=new URL("../icons/nature/space-landscape-fire/mountain-steam/mountain-steam-fill.svg?v=0c7be1a91f1b94a66374475a3f4f2035a5e725199a5acbef6939cb3e21fb475a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
