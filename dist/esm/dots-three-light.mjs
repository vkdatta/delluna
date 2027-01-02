export const name="dots-three-light";
export const id="dl_691b4e0530e844b48a1a";
export const url=new URL("../icons/ui/menus-navigation/dots-three/dots-three-light.svg?v=00df0c4beb1d8eaea39da61c32749aeebec8da89e4a5feb1253897e57620275b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
