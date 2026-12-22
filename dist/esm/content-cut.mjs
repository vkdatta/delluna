export const name="content-cut";
export const id="dl_5fcaa7ee281f5478d150";
export const url=new URL("../icons/ui/actions/content-cut/content-cut.svg?v=23f1448f7357249c963059ec65a6dfc26308af5d8ceed5556774393ef1327b23",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
