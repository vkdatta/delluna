export const name="picture-in-picture-large";
export const id="dl_29daafabf08f68a68423";
export const url=new URL("../icons/media/images-gallery/picture-in-picture-large/picture-in-picture-large.svg?v=2b79f26de8c2da80ed57d927ade0a95420c2b2f571f53105c9abe500ce575c75",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
