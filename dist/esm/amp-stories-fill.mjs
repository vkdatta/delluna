export const name="amp-stories-fill";
export const id="dl_72b07fa24b69908a04b6";
export const url=new URL("../icons/media/video-cinema/amp-stories/amp-stories-fill.svg?v=d8cac0e916215a0788a12b3b376160db2b5791fb98ab2991ac6b4a46a20f995b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
