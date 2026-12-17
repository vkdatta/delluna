export const name="parachute";
export const id="dl_c7c2afd28e5446a1bc8a";
export const url=new URL("../icons/transport/air-sea/parachute/parachute.svg?v=489df7df398349a510b3f819b607b3328f4fdeced1e42fc6f09f787898e54b44",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
