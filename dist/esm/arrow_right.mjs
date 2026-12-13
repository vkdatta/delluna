export const name="arrow_right";
export const id="dl_fc487ac4461ef315f55e";
export const url=new URL("../icons/arrows/straight/arrow_right/arrow_right.svg?v=3bb7e729704ecc5cb6887a7e608ff781833cf70a477bfa56f788018673d74541",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
