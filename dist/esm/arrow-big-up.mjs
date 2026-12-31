export const name="arrow-big-up";
export const id="dl_8b4d2ec492f74488bd51";
export const url=new URL("../icons/delluna-arrows-6-weights/arrow-big-up/arrow-big-up.svg?v=5ea743282d6303dad13fe308d4d18b9d59ad986effab91674780faecb0d3b33b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
