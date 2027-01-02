export const name="funicular-fill";
export const id="dl_90ce661dd1dc07a0c46c";
export const url=new URL("../icons/transport/public-transit/funicular/funicular-fill.svg?v=8b80b871a7b9b3a61d1e167d6dcdbb1c2bdf62e8ea3baa19387a210944fd3a39",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
