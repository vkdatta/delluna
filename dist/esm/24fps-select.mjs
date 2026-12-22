export const name="24fps-select";
export const id="dl_71eb5ba617a692fa1cc6";
export const url=new URL("../icons/media/video-resolution/24fps-select/24fps-select.svg?v=d99a3377de109a65246e3e7532612fa2f77174a9e7ca844839462c4c8c7042ee",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
