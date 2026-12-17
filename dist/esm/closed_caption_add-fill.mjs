export const name="closed_caption_add-fill";
export const id="dl_6d4c6603fa2fedc694e1";
export const url=new URL("../icons/media/video-cinema/closed_caption_add/closed_caption_add-fill.svg?v=ceb9e3622aeda2b95c33374019cbd2321ec4e06c028ac296f1d033e6b9d26a50",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
