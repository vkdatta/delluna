export const name="filter_9_plus";
export const id="dl_3c57a2012691dd603c88";
export const url=new URL("../icons/media/image-editing/filter_9_plus/filter_9_plus.svg?v=03957476d67d9d01e4a61f512d06fe0bae5d1f89a6eab3e1c0b5381a166f278f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
