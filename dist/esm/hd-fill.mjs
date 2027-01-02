export const name="hd-fill";
export const id="dl_8871b402b9552d49937c";
export const url=new URL("../icons/media/video-resolution/hd/hd-fill.svg?v=f93ceb6f60c33ec4648127375c72550669cecd75bf8ad3b3a3294e8d9104ea8c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
