export const name="zodiac-indian-vrishabha-duotone";
export const id="dl_b5dfc4cd40c049d4b1c6";
export const url=new URL("../icons/icons/zodiac-indian-vrishabha/zodiac-indian-vrishabha-duotone.svg?v=02d00448546f09b76240b35d6771f6047c0017938383bb8b19fe45a6a7562e9c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
