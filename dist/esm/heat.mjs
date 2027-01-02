export const name="heat";
export const id="dl_6820e00a0a4b8f111ab4";
export const url=new URL("../icons/smart-home/climate-hvac/heat/heat.svg?v=b1898d304a37ca401c83abe8450857459381b0011e98b72222570dae439d9281",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
