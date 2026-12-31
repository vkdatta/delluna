export const name="eyeglasses-light";
export const id="dl_fe5522c9f38542baace2";
export const url=new URL("../icons/leisure/fashion/eyeglasses/eyeglasses-light.svg?v=866d22f9db60c9004943b315ee80ef98f2247153d6827e3c308aeb2c1960be7c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
