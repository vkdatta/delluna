export const name="diagonal-line-fill";
export const id="dl_9bd400e2d3ac5ae4c4c7";
export const url=new URL("../icons/shapes/lines-dots-patterns/diagonal-line/diagonal-line-fill.svg?v=be2da9c86459618a34009eb70fc48405d0263fb4c020111d1faa4cb8be249403",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
