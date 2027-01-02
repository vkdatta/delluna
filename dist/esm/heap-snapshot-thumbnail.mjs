export const name="heap-snapshot-thumbnail";
export const id="dl_9efbfd6cbe768e034d48";
export const url=new URL("../icons/development/code/heap-snapshot-thumbnail/heap-snapshot-thumbnail.svg?v=85a720a0be297851159fb9cff659d6395e9707ecb73068ada52b49246702116f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
