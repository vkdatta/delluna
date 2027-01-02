export const name="wounds-injuries-fill";
export const id="dl_4c5354a4711a76494b0e";
export const url=new URL("../icons/health-medical/medical-care/wounds-injuries/wounds-injuries-fill.svg?v=1c6ed778630451efbde848bdb89bf3cb5afd133f0ad75f07865fddc3115d061f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
