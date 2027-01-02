export const name="dry";
export const id="dl_714d3bcbdac45c66b9f1";
export const url=new URL("../icons/nature/weather/dry/dry.svg?v=5f630804c4a5658df9c8baf0003744ef26d0a7b2ab6db747e87f69b74c765bf8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
