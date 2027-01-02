export const name="smiley-very-dissatisfied-fill";
export const id="dl_7a9c4aad0dc4980a0cd9";
export const url=new URL("../icons/people/faces-emotions/smiley-very-dissatisfied/smiley-very-dissatisfied-fill.svg?v=49c8a0c8111f648e0c83b401b1519953935b71b73c8308e074a93702dfb1114b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
