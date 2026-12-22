export const name="scribble-loop-light";
export const id="dl_2f6edf0ddeba6b673e6b";
export const url=new URL("../icons/drawing-design/drawing-tools/scribble-loop/scribble-loop-light.svg?v=8af90ed33ebf49486c5da918e6b38d765b798d9904e3884bc82485f13c195e76",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
