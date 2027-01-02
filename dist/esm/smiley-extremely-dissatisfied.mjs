export const name="smiley-extremely-dissatisfied";
export const id="dl_5c3f8587474f736f4417";
export const url=new URL("../icons/people/faces-emotions/smiley-extremely-dissatisfied/smiley-extremely-dissatisfied.svg?v=20ea351db510c3b8dcce37cfbdd437a71037b154817cdda35b45edff0efc2402",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
