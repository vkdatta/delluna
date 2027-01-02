export const name="donut-large-fill";
export const id="dl_5c07bd5388d8183e7569";
export const url=new URL("../icons/data-charts/charts/donut-large/donut-large-fill.svg?v=899297337e382fc3b8d4a69b3839e04a4c40e567322495aff41993194bcc538c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
