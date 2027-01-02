export const name="tools-installation-kit-fill";
export const id="dl_49c9db3d155d1bf6f7cb";
export const url=new URL("../icons/tools-energy/hand-tools/tools-installation-kit/tools-installation-kit-fill.svg?v=4d7d20d1868329bbe867b8aee00123f8736f130b79489f764e42c3ead33eb70c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
