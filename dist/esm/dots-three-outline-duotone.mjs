export const name="dots-three-outline-duotone";
export const id="dl_ec93b84bd2d94d4e93d5";
export const url=new URL("../icons/ui/menus-navigation/dots-three-outline/dots-three-outline-duotone.svg?v=e26027aaf23b41814695ad353cd87a8d45c3cf6e485e6378d793b63e358c8c8c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
