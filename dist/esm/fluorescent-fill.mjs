export const name="fluorescent-fill";
export const id="dl_5a9be335e5ea7edebcf8";
export const url=new URL("../icons/smart-home/lighting/fluorescent/fluorescent-fill.svg?v=04eb2892fa3b37cb11af14b0a73ee678fab31b4fabab2c3f6d5b9560eb781a3c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
