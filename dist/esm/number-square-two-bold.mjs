export const name="number-square-two-bold";
export const id="dl_92d8ca1d09e94f96bb1b";
export const url=new URL("../icons/math/numbers/number-square-two/number-square-two-bold.svg?v=9a574cc58c4d11856d415211a8706c8caf82dc4df330d8ab33b85b05129ef299",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
