export const name="dot-chevron-light";
export const id="dl_b80fbf19cefe416b8093";
export const url=new URL("../icons/delluna-chevrons-6-weights/dot-chevron/dot-chevron-light.svg?v=cc5deacd6c7a04bac708e3b011909899e645fdd6e13cfe711925cab7182094fb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
