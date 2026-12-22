export const name="night-sight-auto-fill";
export const id="dl_f25158a23d35434646b2";
export const url=new URL("../icons/nature/weather/night-sight-auto/night-sight-auto-fill.svg?v=3144c48e37868ac8560107df73624c2b109d4cc865582964c2520caa40293649",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
