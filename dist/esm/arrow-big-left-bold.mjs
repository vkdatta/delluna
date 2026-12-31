export const name="arrow-big-left-bold";
export const id="dl_35186978b6d24183956b";
export const url=new URL("../icons/delluna-arrows-6-weights/arrow-big-left/arrow-big-left-bold.svg?v=c3a0b13543d532650fd9eb08a672697e5c026c111c848fb795993620971fc780",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
