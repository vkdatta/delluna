export const name="dots-three-thin";
export const id="dl_1fa07a5bff364d5780a6";
export const url=new URL("../icons/ui/menus-navigation/dots-three/dots-three-thin.svg?v=52ac2d46a18453ee3b8176e82cce4030b91d334b236383d63bb3b28b9c5c06d5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
