export const name="funnel-simple-duotone";
export const id="dl_2ccd14905bcb476bafc9";
export const url=new URL("../icons/ui/search-filter-sort/funnel-simple/funnel-simple-duotone.svg?v=0ad7d336b0917a399f0cdb579bde4f17683f32a5c7856346d40ed3996e7d2e10",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
