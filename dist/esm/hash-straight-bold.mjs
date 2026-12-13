export const name="hash-straight-bold";
export const id="dl_04d8b6b6e54f4b52a800";
export const url=new URL("../icons/symbols/flags-signs/hash-straight/hash-straight-bold.svg?v=8a9786c4bfd3a973346cddf70d6dedac881050f9c9bec143145ed33f01f88e53",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
