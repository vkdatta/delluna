export const name="chevron-left-thin";
export const id="dl_39636509f8fe4055aea0";
export const url=new URL("../icons/delluna-arrows-chevrons/chevron-left/chevron-left-thin.svg?v=7e19512a65e90f00cf56c4b0874a79ebd8c7275b425c959eac7dd0ada4ba29ca",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
