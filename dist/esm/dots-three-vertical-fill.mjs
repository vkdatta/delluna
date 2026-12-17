export const name="dots-three-vertical-fill";
export const id="dl_c7329b2c456042b49081";
export const url=new URL("../icons/ui/menus-navigation/dots-three-vertical/dots-three-vertical-fill.svg?v=16ed29e032fff6d9744c64521cf793a68e15f00ceb72efd4286bf40bc87a2530",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
