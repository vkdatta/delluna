export const name="broken-image";
export const id="dl_eb9514dcfa076f0eab8f";
export const url=new URL("../icons/media/images-gallery/broken-image/broken-image.svg?v=216fbf2b2dbbf467cf92743e0f7d306afbaca986f37e2f746f9460fb7e270b24",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
