export const name="dots-three-outline-light";
export const id="dl_58a6a3aadfb44e7884a6";
export const url=new URL("../icons/ui/menus-navigation/dots-three-outline/dots-three-outline-light.svg?v=217eb025aed6962d2370df8b050f04604063080c47d1a9bd17f50da508b5dd9e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
