export const name="missed-video-call";
export const id="dl_1b4784b2e1afabbbab7b";
export const url=new URL("../icons/media/video-cinema/missed-video-call/missed-video-call.svg?v=d0921605498f1f1aa6d48a061293368a029e0f52bc4494abf82e9bd52b13b05e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
