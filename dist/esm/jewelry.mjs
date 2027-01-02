export const name="jewelry";
export const id="dl_b0134166c1a68e9c42e1";
export const url=new URL("../icons/leisure/fashion/jewelry/jewelry.svg?v=5afaf27b87689ff0ba891c870d0a3a02e9cb5d00f3e975063e7c47646ba07747",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
