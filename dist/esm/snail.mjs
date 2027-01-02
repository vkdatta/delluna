export const name="snail";
export const id="dl_15aefd6f41c70de47d76";
export const url=new URL("../icons/nature/animals-insects/snail/snail.svg?v=3a8dbab2d1e998022d96ea8b2c254165896e027b2122f7fa85461460faad2aa6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
