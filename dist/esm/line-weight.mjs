export const name="line-weight";
export const id="dl_b4d9bb5f30a92ceab4da";
export const url=new URL("../icons/shapes/lines-dots-patterns/line-weight/line-weight.svg?v=e56606804b99f09b93f49216f2f207c70a1d78f22fb95f9344fed2ad2a99feb6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
