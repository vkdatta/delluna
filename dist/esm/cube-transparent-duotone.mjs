export const name="cube-transparent-duotone";
export const id="dl_700e254ac2b94874a424";
export const url=new URL("../icons/shapes/basic-shapes/cube-transparent/cube-transparent-duotone.svg?v=17f47aee2a10d6ffe04fc5e8b871ec734f84e5b3e21b1e8439d5f0bffe821a45",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
