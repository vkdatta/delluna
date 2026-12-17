export const name="command-light";
export const id="dl_89df09f71b7147f99e3a";
export const url=new URL("../icons/development/code/command/command-light.svg?v=ede89c6ed404c595cac9f7bc1a7c3e1887163131d707ae542215c5c95e0a6717",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
