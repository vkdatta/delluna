export const name="acorn-light";
export const id="dl_0ff8beb2e0c441f2b532";
export const url=new URL("../icons/nature/animals-insects/acorn/acorn-light.svg?v=4b8504c6d5ee3b5ab59a5ddecfabf6bc3341db3a6e4b866221121bed5071a590",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
