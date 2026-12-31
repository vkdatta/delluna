export const name="undo-dot";
export const id="dl_8a9ed63fee534c6da385";
export const url=new URL("../icons/arrows/turns-curves/undo-dot/undo-dot.svg?v=703de40d3a592979a16a8b997fc74d6aa81deec8ebf92dc961f049e03fdc8032",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
