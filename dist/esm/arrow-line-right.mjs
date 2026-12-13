export const name="arrow-line-right";
export const id="dl_ab38a6e54826459f9a41";
export const url=new URL("../icons/arrows/straight/arrow-line-right/arrow-line-right.svg?v=289f2728e235a4e3f548978b7c602631ec20c86cc1dc767c3e2cc156d133234d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
