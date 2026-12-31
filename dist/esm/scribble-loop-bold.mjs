export const name="scribble-loop-bold";
export const id="dl_bab05b7690245eaff927";
export const url=new URL("../icons/drawing-design/drawing-tools/scribble-loop/scribble-loop-bold.svg?v=cda16d0301f3d0d8497ca074589a1b14a1a865e6db7370e27dade85781557e83",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
