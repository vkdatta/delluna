export const name="parachute-light";
export const id="dl_effad13ce91e497d87d2";
export const url=new URL("../icons/transport/air-sea/parachute/parachute-light.svg?v=0ef47a8b093d56bccaab98922ed636c29f6bc1819cc2122a92af1bbe24643dac",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
