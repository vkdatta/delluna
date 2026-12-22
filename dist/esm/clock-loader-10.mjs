export const name="clock-loader-10";
export const id="dl_d961e07d4dcba780e1ab";
export const url=new URL("../icons/time/clocks-timers/clock-loader-10/clock-loader-10.svg?v=ebfcef5003521c9a3a79484d292859bdd9ad97f0730e855e0c0fd31a79316a76",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
