export const name="severe-cold";
export const id="dl_5a6f36b0bb4a7ce2ed18";
export const url=new URL("../icons/nature/weather/severe-cold/severe-cold.svg?v=f1999e93ed4fba193b5a4e81017ac7edf805814990810d8de9e36015789f3955",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
