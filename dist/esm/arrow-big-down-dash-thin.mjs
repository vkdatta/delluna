export const name="arrow-big-down-dash-thin";
export const id="dl_f4a98d538b1b4351bee3";
export const url=new URL("../icons/delluna-arrows-6-weights/arrow-big-down-dash/arrow-big-down-dash-thin.svg?v=3b936e7ee02ea4350d87c096db19d9bde41d89403d3e0ef6c3c43ad870ff21e5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
