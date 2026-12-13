export const name="eye-light";
export const id="dl_4ef7c109a7aa4be2a2c8";
export const url=new URL("../icons/ui/visibility/eye/eye-light.svg?v=d7caa325711784ed9cda49b32da9ee49705fce80825b40c0ba43b82e14d216cf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
