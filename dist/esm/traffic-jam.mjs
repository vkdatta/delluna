export const name="traffic-jam";
export const id="dl_84f2908f229ec048c48f";
export const url=new URL("../icons/transport/traffic-roads-fuel/traffic-jam/traffic-jam.svg?v=e1c7008c412227d8b1871ff331a5d301c25c014a1d88546e94588990bc85c1b6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
