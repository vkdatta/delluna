export const name="zodiac-indian-vrishabha";
export const id="dl_f86f8b09204c465eb86e";
export const url=new URL("../icons/icons/zodiac-indian-vrishabha/zodiac-indian-vrishabha.svg?v=cf536aafbf338cd75085179c2c1eef9165abf5d7bdf0baa56e8f8c5d50b62797",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
