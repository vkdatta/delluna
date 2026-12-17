export const name="dots-three-circle-light";
export const id="dl_2588190128a9429aaf36";
export const url=new URL("../icons/ui/menus-navigation/dots-three-circle/dots-three-circle-light.svg?v=2c8164f70633f86251a8ff45fc15c4e1af0eb356d4c8bd097e6ea3cabac209ea",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
