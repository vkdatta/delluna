export const name="diagonal-line-fill";
export const id="dl_9bd400e2d3ac5ae4c4c7";
export const url=new URL("../icons/shapes/lines-dots-patterns/diagonal-line/diagonal-line-fill.svg?v=f3d16b661b663246d5b60bbbaccba35b9f5fb14996f4855369e89177615fabd1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
