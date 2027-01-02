export const name="format-clear";
export const id="dl_9c0dc5ab4cd48479e609";
export const url=new URL("../icons/text-editing/formatting/format-clear/format-clear.svg?v=9a78b350a021db832e98185204177f99a607395a26f4d449cd416d79cd8200f1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
