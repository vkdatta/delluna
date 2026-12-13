export const name="square-minus";
export const id="dl_4accee062c114ff78f8b";
export const url=new URL("../icons/math/operators/square-minus/square-minus.svg?v=d024e8c21d4ad9acb5e921bd493b28deab74dd8d6bfdbb8523b74e6bef13b701",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
