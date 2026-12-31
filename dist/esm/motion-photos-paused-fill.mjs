export const name="motion-photos-paused-fill";
export const id="dl_cd429a544da41cdaf0a9";
export const url=new URL("../icons/media/images-gallery/motion-photos-paused/motion-photos-paused-fill.svg?v=cf5511fab8c85ffaa627798fc14ebb4c3fbe2d37c24bb843d25dd5467b644610",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
