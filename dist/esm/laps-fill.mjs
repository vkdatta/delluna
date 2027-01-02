export const name="laps-fill";
export const id="dl_5f924ef41746aeb2e7de";
export const url=new URL("../icons/health-medical/fitness-wellness/laps/laps-fill.svg?v=aa09d336bdb8866fbe648a3e6f051d51691b1c9492c84243ff38b5ef7ab05e1a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
