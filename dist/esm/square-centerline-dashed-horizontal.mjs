export const name="square-centerline-dashed-horizontal";
export const id="dl_31bf86d656234bc38f80";
export const url=new URL("../icons/shapes/basic-shapes/square-centerline-dashed-horizontal/square-centerline-dashed-horizontal.svg?v=067dfc3808d1f94b1988284663f805e2bff5032be9f3b7bbc7dade8bda146a3f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
