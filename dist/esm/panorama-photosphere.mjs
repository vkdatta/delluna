export const name="panorama-photosphere";
export const id="dl_6a1d5514b0d5cdbb7b3d";
export const url=new URL("../icons/media/images-gallery/panorama-photosphere/panorama-photosphere.svg?v=65a4a20821bb7e4e78bf8d8ad84920c85ce86ddb6b3db4577d1e9006f20bf19c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
