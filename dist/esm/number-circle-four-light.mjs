export const name="number-circle-four-light";
export const id="dl_d80d9274389f410daa6b";
export const url=new URL("../icons/math/numbers/number-circle-four/number-circle-four-light.svg?v=55365ef57f01363ae1a657f419ad1746c771b65119073ac73ad05717c9b69d20",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
