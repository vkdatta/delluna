export const name="circle-arrow-out-down-right";
export const id="dl_2f01ba5af260463d892f";
export const url=new URL("../icons/arrows/in-circle-square/circle-arrow-out-down-right/circle-arrow-out-down-right.svg?v=a72baa491a32533a8a87141051f8b9d2876cdcfff935aac8c56e7beca5290fc4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
