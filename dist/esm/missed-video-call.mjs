export const name="missed-video-call";
export const id="dl_1b4784b2e1afabbbab7b";
export const url=new URL("../icons/media/video-cinema/missed-video-call/missed-video-call.svg?v=6494d181e95810c73ff543cca0d88554b1727f81cd9a959f20e12d31ba148694",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
