export const name="dots-three-outline-vertical";
export const id="dl_3afeee16072d4ded9f4e";
export const url=new URL("../icons/ui/menus-navigation/dots-three-outline-vertical/dots-three-outline-vertical.svg?v=acd0950379f1b13b9704fd341fc3fdcca1aa84c2425efdc33a8b248630d86f40",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
