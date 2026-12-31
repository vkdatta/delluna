export const name="drop-duotone";
export const id="dl_c57abf3ac72e4c808a3b";
export const url=new URL("../icons/nature/weather/drop/drop-duotone.svg?v=b263461c657b14c1c9c1e845e05e71d73afac85260c23bfe34b28901788b3286",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
