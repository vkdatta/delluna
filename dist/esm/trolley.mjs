export const name="trolley";
export const id="dl_5c46a0aed45d20e03ba7";
export const url=new URL("../icons/finance-commerce/shopping-retail/trolley/trolley.svg?v=9817304f119a0a257743645170c0d09e9a18e48f0be38177f114c0d3db317ac6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
