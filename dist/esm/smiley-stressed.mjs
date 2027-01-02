export const name="smiley-stressed";
export const id="dl_d5f92dc8edb197a7aaf3";
export const url=new URL("../icons/people/faces-emotions/smiley-stressed/smiley-stressed.svg?v=a8daccab06e2907671d24db73c73fec934cac31766c018757468ee8af666238c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
