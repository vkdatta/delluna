export const name="chevrons-left-right-ellipsis";
export const id="dl_66dfad4ff0724e80a58e";
export const url=new URL("../icons/delluna-arrows-chevrons/chevrons-left-right-ellipsis/chevrons-left-right-ellipsis.svg?v=18e9fbdfccc4e3b8873fc041ab4edaa808056321bd2e39ad6206ed07386d5a2f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
