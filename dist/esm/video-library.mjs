export const name="video-library";
export const id="dl_191f016c2486c861d50e";
export const url=new URL("../icons/media/video-cinema/video-library/video-library.svg?v=5d267fb1a2f4ce5902b6ec3a5cf79ce765e94fc551fa05f67bda569d8c1f613d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
