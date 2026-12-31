export const name="bomb-thin";
export const id="dl_a19d2be794534ccdbf6e";
export const url=new URL("../icons/nature/hazards-disasters/bomb/bomb-thin.svg?v=dc5f4b9c6f7f54f7c1777c7b67ed6d08e8ec80db1f2ad7b3ac3285711b897ab9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
