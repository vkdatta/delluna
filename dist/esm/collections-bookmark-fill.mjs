export const name="collections-bookmark-fill";
export const id="dl_8014b9dc03e3bf9aab0a";
export const url=new URL("../icons/media/images-gallery/collections-bookmark/collections-bookmark-fill.svg?v=40a36f6672091ffd4c1d1ec7b854e2c4477417f4079c9cbd653057bd1afdf5cb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
