export const name="dots-three-vertical-duotone";
export const id="dl_3c0a77ab4d5e45e18a46";
export const url=new URL("../icons/ui/menus-navigation/dots-three-vertical/dots-three-vertical-duotone.svg?v=f3506bd8d68ef08257477fbfdbde267d95feb988e646f7f8ff2685ca36669aab",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
