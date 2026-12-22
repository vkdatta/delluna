export const name="9k-plus";
export const id="dl_0714ea7f1f6dcec4bf36";
export const url=new URL("../icons/media/video-resolution/9k-plus/9k-plus.svg?v=6c8fb11571e6f889682ea7e679621c30e41243a995a680e79624a35472948a37",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
