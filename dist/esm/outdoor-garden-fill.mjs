export const name="outdoor-garden-fill";
export const id="dl_443015c0c21bf4aaa423";
export const url=new URL("../icons/nature/plants-trees/outdoor-garden/outdoor-garden-fill.svg?v=352597c47c54104792d8f424898e6c5f48813f9a78f47a65ad60c89259ea9094",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
