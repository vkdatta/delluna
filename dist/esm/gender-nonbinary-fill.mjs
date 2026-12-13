export const name="gender-nonbinary-fill";
export const id="dl_0b653b5417a547d0877a";
export const url=new URL("../icons/people/body-demographics/gender-nonbinary/gender-nonbinary-fill.svg?v=caa38ffd3c891a653783a3360aac12c5b03c75a87e037a014538da67b6bbc6a3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
