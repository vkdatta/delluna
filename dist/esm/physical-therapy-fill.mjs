export const name="physical-therapy-fill";
export const id="dl_95f279a28213fc166151";
export const url=new URL("../icons/health-medical/fitness-wellness/physical-therapy/physical-therapy-fill.svg?v=4c396d4dbdf24109b6489db0aa683e924a19048745986eb6075ba5a74c610acd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
