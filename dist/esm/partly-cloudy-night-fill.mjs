export const name="partly-cloudy-night-fill";
export const id="dl_be7e3fb271a37c124722";
export const url=new URL("../icons/nature/weather/partly-cloudy-night/partly-cloudy-night-fill.svg?v=1c39fef9892aa68199fecc22c9740e91120034beb5f0e34d88999798489d8dd1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
