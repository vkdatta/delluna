export const name="dots-three-bold";
export const id="dl_f122250fad4d46628159";
export const url=new URL("../icons/ui/menus-navigation/dots-three/dots-three-bold.svg?v=5bd06c9754d075b409e3259350c9abc9ec106ffb3b6f3cd451f6419271163bc1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
