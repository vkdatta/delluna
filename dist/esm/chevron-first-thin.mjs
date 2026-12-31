export const name="chevron-first-thin";
export const id="dl_761587afada8420b9131";
export const url=new URL("../icons/delluna-arrows-chevrons/chevron-first/chevron-first-thin.svg?v=c14a4e974074f42f4114751cec52be4dcede108b6a32e0a106167528229f1659",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
