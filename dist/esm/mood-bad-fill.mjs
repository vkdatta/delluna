export const name="mood-bad-fill";
export const id="dl_687031835730e6f31355";
export const url=new URL("../icons/people/faces-emotions/mood-bad/mood-bad-fill.svg?v=b9d8612a17b8c2f1f1f088db6b106b55ec44e68ce9fb628ee6d1a97254ce2229",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
