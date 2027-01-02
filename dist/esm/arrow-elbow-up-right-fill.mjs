export const name="arrow-elbow-up-right-fill";
export const id="dl_db0bbe4258ae46f3826a";
export const url=new URL("../icons/delluna-arrows-chevrons/arrow-elbow-up-right/arrow-elbow-up-right-fill.svg?v=096b2799595d46c3a7252a9d7e03e98bfa35ba93e9f599db4485fc47f0e60f7d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
