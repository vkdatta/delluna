export const name="fork-knife-bold";
export const id="dl_4a98f5941e5548748a50";
export const url=new URL("../icons/development/version-control/fork-knife/fork-knife-bold.svg?v=3112c12e96d6d491bc0987896f674e5bd2ff9a13b871b92fdd2492b381eb3dbe",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
