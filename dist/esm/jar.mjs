export const name="jar";
export const id="dl_6e0e541cb5de4c50b21e";
export const url=new URL("../icons/food-drink/food/jar/jar.svg?v=e837a23a1f4a8d190d6569afc9e36941e2f9af74de982be6dc6a85858ca57152",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
