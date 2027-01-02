export const name="spa";
export const id="dl_2ceb4af5494fec0a2f51";
export const url=new URL("../icons/nature/plants-trees/spa/spa.svg?v=00f6130946a850b7777bc492ae536680de6b3fe1f463102d1393bbe188e28997",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
