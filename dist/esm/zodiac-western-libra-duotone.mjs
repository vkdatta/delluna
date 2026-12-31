export const name="zodiac-western-libra-duotone";
export const id="dl_2e68c031457c473c95e6";
export const url=new URL("../icons/icons/zodiac-western-libra/zodiac-western-libra-duotone.svg?v=2fb669e05e1e063d44ea9ec258e46ceab101c0cc40e7629200f6cf396474349c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
