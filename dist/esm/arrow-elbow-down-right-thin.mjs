export const name="arrow-elbow-down-right-thin";
export const id="dl_bfbf953780de4a92a3d2";
export const url=new URL("../icons/delluna-arrows-chevrons/arrow-elbow-down-right/arrow-elbow-down-right-thin.svg?v=cd09d1e0219bbca57add82474f3bf9fed9b61096a9ce1b84ddfd7bf11d3e745b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
