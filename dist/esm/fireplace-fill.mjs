export const name="fireplace-fill";
export const id="dl_25e8697f481d3198ad0a";
export const url=new URL("../icons/nature/space-landscape-fire/fireplace/fireplace-fill.svg?v=24bf070e43b51a13940380fb2e4f1fe77223529749a355a274fb0d41e1eadd7a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
