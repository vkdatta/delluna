export const name="detector-co";
export const id="dl_7e6aec438660dff93025";
export const url=new URL("../icons/smart-home/sensors-detectors/detector-co/detector-co.svg?v=77750b53e4f8ef03c9745bdc4c2edfd6d482af9ca1f1c126cfc365f189863b5f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
