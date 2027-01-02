export const name="thermostat-carbon";
export const id="dl_92d23bb465d705c7ed99";
export const url=new URL("../icons/smart-home/climate-hvac/thermostat-carbon/thermostat-carbon.svg?v=d3fb76d8192183c80c69965af698d7bdb49d6d4511f6abfaabe7fe53ef5bccc7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
