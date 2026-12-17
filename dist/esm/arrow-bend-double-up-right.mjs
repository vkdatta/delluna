export const name="arrow-bend-double-up-right";
export const id="dl_8153cf497b64422a8305";
export const url=new URL("../icons/arrows/straight/arrow-bend-double-up-right/arrow-bend-double-up-right.svg?v=32c82387618ebbf1fb88f1db42f7cc08d94605870c4265292d91307a645702f6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
