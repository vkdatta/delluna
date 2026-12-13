export const name="brackets-curly-bold";
export const id="dl_a4ba393c0042471aa1f9";
export const url=new URL("../icons/text-editing/formatting/brackets-curly/brackets-curly-bold.svg?v=abbcb29a0dc7b046ea4b5ca71bc9e71a6263c729765e7825c6dc010f492ebea8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
