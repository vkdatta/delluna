export const name="image-broken-light";
export const id="dl_7dab69d6c25e4b25b1f7";
export const url=new URL("../icons/media/images-gallery/image-broken/image-broken-light.svg?v=b749e5658dbea5c27d2ffc1b179e2a8c53a79ff74a9e6352c55373d55ed0bfd3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
