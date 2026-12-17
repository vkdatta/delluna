export const name="bug-beetle-bold";
export const id="dl_f9708960e77645a8b794";
export const url=new URL("../icons/nature/animals-insects/bug-beetle/bug-beetle-bold.svg?v=642dfadd3f0861cd7ffd555b3ec4f87fde3f046c68b60056aba48164d01256ca",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
