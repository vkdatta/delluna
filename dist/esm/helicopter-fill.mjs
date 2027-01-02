export const name="helicopter-fill";
export const id="dl_789624d9b8e8311d834e";
export const url=new URL("../icons/transport/air-sea/helicopter/helicopter-fill.svg?v=95e3848f09d18b6e8d1f535d61dc427376f9259d0d66c100a3f25f1e7065a9f1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
