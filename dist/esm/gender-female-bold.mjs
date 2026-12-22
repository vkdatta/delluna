export const name="gender-female-bold";
export const id="dl_b49db5e6906943d8b339";
export const url=new URL("../icons/people/body-demographics/gender-female/gender-female-bold.svg?v=05443a5a8cace29b051cd9bfdf8afbe681ba2844f0beeb9138e58393caacc7a0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
