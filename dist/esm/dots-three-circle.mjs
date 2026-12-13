export const name="dots-three-circle";
export const id="dl_31e0b5239644432fbb85";
export const url=new URL("../icons/ui/menus-navigation/dots-three-circle/dots-three-circle.svg?v=10f9bc60e36813e3135b6581f383b13a23569dfe4ba80f1c198f09e533b97650",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
