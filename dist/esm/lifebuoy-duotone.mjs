export const name="lifebuoy-duotone";
export const id="dl_5d77ea680d2e45f99038";
export const url=new URL("../icons/leisure/sports/lifebuoy/lifebuoy-duotone.svg?v=adaa0368a3342c918f91458df3c9a04dbdcf9e2572065d24a03bd8c8db48ac80",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
