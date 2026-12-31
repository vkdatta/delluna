export const name="diff";
export const id="dl_84b8a3c90e4d485eb9fc";
export const url=new URL("../icons/development/code/diff/diff.svg?v=0bed5d1b2882a10a5f886a401b9d631f3fa97d5dae4663e4d560776e7b77395c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
