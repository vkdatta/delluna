export const name="fiber-manual-record";
export const id="dl_f5d14cf4361bafd7ef20";
export const url=new URL("../icons/media/playback-controls/fiber-manual-record/fiber-manual-record.svg?v=48245c004e5a71eed4e2deac9ba559abb4886bf2710e4a6a779527c3d78b9c8e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
