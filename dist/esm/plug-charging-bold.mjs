export const name="plug-charging-bold";
export const id="dl_49e9b8e482ac4586ba76";
export const url=new URL("../icons/tools-energy/power-electricity/plug-charging/plug-charging-bold.svg?v=096c18258f91e145729ffe212c244f6f388ee3dee7f7f044006ccba29659527d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
