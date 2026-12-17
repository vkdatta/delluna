export const name="dots-three-circle-duotone";
export const id="dl_b4d10c643b6a4b389dbc";
export const url=new URL("../icons/ui/menus-navigation/dots-three-circle/dots-three-circle-duotone.svg?v=a424f3a061b2cbd3f378e40afa356bf8acb8418bee3c63687f5c3c0387c73617",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
