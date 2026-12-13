export const name="gender-female-duotone";
export const id="dl_5372a9de0cbe4c1aba0a";
export const url=new URL("../icons/people/body-demographics/gender-female/gender-female-duotone.svg?v=5e1ae4f6136cc9c8b1ffceb5d2d12e0c8bbe93af817f44b4278be22131fef0b7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
