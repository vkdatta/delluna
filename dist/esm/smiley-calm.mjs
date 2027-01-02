export const name="smiley-calm";
export const id="dl_418a5166651920b660fd";
export const url=new URL("../icons/people/faces-emotions/smiley-calm/smiley-calm.svg?v=8a062bfa04b0eae7c96135a9dfe2622d6834bfee0ea4d527924967f87ce23e9c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
