export const name="trail-length-medium-fill";
export const id="dl_f4bc1b2e4c22a448604b";
export const url=new URL("../icons/health-medical/fitness-wellness/trail-length-medium/trail-length-medium-fill.svg?v=4cb7607fd1d3b8032c88eac08c504d6a77fad03cd9d86597ac04f7be79575f8f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
