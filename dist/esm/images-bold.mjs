export const name="images-bold";
export const id="dl_1efc187a0f114ab58870";
export const url=new URL("../icons/media/images-gallery/images/images-bold.svg?v=b47831c491db68a2f30b965f7299c0936c0b84bdade67d59d8bdae615e62c9ee",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
