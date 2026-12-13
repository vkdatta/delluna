export const name="battery-vertical-empty-bold";
export const id="dl_ea78f4180c7b4ed781d1";
export const url=new URL("../icons/mobile/battery/battery-vertical-empty/battery-vertical-empty-bold.svg?v=d572e60feb451441f137b054f421797dac90a99ed2ce52ec6a4598a34929ebfb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
