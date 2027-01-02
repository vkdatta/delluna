export const name="mood";
export const id="dl_cf293dec761b9fcba038";
export const url=new URL("../icons/people/faces-emotions/mood/mood.svg?v=b1cabb1d08e7034e1d21ab0dce1e41403f3ca1a28a1d8a68e88c2c4aa65af1b9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
