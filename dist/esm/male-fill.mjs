export const name="male-fill";
export const id="dl_04a4b979ae772091acca";
export const url=new URL("../icons/people/body-demographics/male/male-fill.svg?v=c9bde21684afa8b51bab889be8279d5613b6194bb503bf32aa218ab0392da3eb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
