export const name="arrow-big-down-dash-bold";
export const id="dl_306233b045b14211bd61";
export const url=new URL("../icons/delluna-arrows-6-weights/arrow-big-down-dash/arrow-big-down-dash-bold.svg?v=67ed4d967a38ff5d64db4c177caac440be73e588b3ecf47948793dbc106ac314",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
