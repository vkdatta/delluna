export const name="mobile-question";
export const id="dl_30f57dcfd34b78a0e41e";
export const url=new URL("../icons/mobile/phone/mobile-question/mobile-question.svg?v=a01a19c0e57afd9f3b98d6a71f820937ecbe18900aea4bf487b6964183f69852",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
