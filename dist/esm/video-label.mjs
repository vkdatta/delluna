export const name="video-label";
export const id="dl_be9aa597fdc940ae346f";
export const url=new URL("../icons/media/video-cinema/video-label/video-label.svg?v=517fe790f4c70de03fbbbe37e0a9235f1aadefb0d321e5ff188f3d2c909294d4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
