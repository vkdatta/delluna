export const name="pen-size-4-fill";
export const id="dl_15a0b366829746028ea0";
export const url=new URL("../icons/drawing-design/drawing-tools/pen-size-4/pen-size-4-fill.svg?v=bf21c670992aa80ee4b8959ded415f9049005423372fb48c185654913ac1d663",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
