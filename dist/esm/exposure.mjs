export const name="exposure";
export const id="dl_537aa3bc3350b62144b4";
export const url=new URL("../icons/media/image-editing/exposure/exposure.svg?v=84dd1a66f417ea3b0ad1286ca213860e2e1f08ba7b3549dbf419e5afe2464cd8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
