export const name="tv-gen-fill";
export const id="dl_7ae2c7a4cd96a51c3558";
export const url=new URL("../icons/media/video-cinema/tv-gen/tv-gen-fill.svg?v=d151258cdc0db468b81a036fadca3686b5888e30475bd3e3cb6cf1561b4864f6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
