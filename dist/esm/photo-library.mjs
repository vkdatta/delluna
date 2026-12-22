export const name="photo-library";
export const id="dl_b7654de47759758eb35d";
export const url=new URL("../icons/media/images-gallery/photo-library/photo-library.svg?v=1c6ee47f46b0b8f8d575e8f2e75a4128b81db19bda1348efa01d4e2d21444f72",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
