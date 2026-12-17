export const name="dots-three-circle-vertical-fill";
export const id="dl_c5bbe10efcb340b9ab4a";
export const url=new URL("../icons/ui/menus-navigation/dots-three-circle-vertical/dots-three-circle-vertical-fill.svg?v=4fc170c1c5297693e4d75758825a9bd574ed8353aba3fa06bd987d11a3611b92",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
