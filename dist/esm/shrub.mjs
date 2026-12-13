export const name="shrub";
export const id="dl_f40a234a1ab74e459391";
export const url=new URL("../icons/nature/plants-trees/shrub/shrub.svg?v=fb9e6f3793e7e4e59c5fb5c02c3d2d45f86feea178d5bcae5af711d902816185",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
