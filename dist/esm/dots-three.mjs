export const name="dots-three";
export const id="dl_8f99c192f47c4fefbbe5";
export const url=new URL("../icons/ui/menus-navigation/dots-three/dots-three.svg?v=ca4e748007101155641ec3041cd129bb03a8030d0eed16e313b9dd75e6beac77",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
