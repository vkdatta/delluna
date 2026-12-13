export const name="number-circle-zero-thin";
export const id="dl_a0976d7295bd41d691c8";
export const url=new URL("../icons/math/numbers/number-circle-zero/number-circle-zero-thin.svg?v=b084bfb09f29fe87d69cb099661ccc684edbdfe9f1278582e83b226783864c1e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
