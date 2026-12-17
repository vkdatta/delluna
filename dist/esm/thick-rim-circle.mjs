export const name="thick-rim-circle";
export const id="dl_40f2c6e7d486239cde94";
export const url=new URL("../icons/shapes/basic-shapes/thick-rim-circle/thick-rim-circle.svg?v=69f9911f94998ff998001f2c0454372a4cee6ea91357397c8c34b63e6a2f3e5d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
