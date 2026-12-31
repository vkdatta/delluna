export const name="arrow-elbow-left-down-light";
export const id="dl_61e535dcf0824920af5b";
export const url=new URL("../icons/delluna-arrows-chevrons/arrow-elbow-left-down/arrow-elbow-left-down-light.svg?v=b841c36dec918b5da21d42cbbcbf240abbe3ffa5820e09fd4b96ee19d0694c69",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
