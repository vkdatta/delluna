export const name="coda-logo-bold";
export const id="dl_4cad800a18134fd4a5f2";
export const url=new URL("../icons/brands/logos/coda-logo/coda-logo-bold.svg?v=d85ac535ddbb0b818dd8eee50d650a27edc9159933eb9a6f87187e355df6c598",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
