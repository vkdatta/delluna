export const name="sports-golf";
export const id="dl_359fc6744398ff912673";
export const url=new URL("../icons/leisure/sports/sports-golf/sports-golf.svg?v=e5668b293233a075f34ab84112c326976e0285864c2fa8a87e674e83732874a6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
