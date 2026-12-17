export const name="image";
export const id="dl_0e16e918a3710bd22e61";
export const url=new URL("../icons/media/images-gallery/image/image.svg?v=c14d2ed64a6d7f7b8dbc09afc6edb6d7fbadf58694314fac2b89eda21121d582",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
