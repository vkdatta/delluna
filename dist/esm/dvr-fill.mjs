export const name="dvr-fill";
export const id="dl_7286cd35fe62e1bdf817";
export const url=new URL("../icons/media/video-cinema/dvr/dvr-fill.svg?v=b65327b3e7c32e04c934b9b2b84f69cb9d3eaea8c01ef209165dcdfdf5554f31",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
