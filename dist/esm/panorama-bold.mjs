export const name="panorama-bold";
export const id="dl_108f6512875248e58401";
export const url=new URL("../icons/media/images-gallery/panorama/panorama-bold.svg?v=6e3d59ed1eeb90c7e47a8aece9f9292e04f89f8da8c6f46fa069175ae23c3f51",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
