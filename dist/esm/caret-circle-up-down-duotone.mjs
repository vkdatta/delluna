export const name="caret-circle-up-down-duotone";
export const id="dl_613fd99b16c54c479441";
export const url=new URL("../icons/arrows/chevrons-carets/caret-circle-up-down/caret-circle-up-down-duotone.svg?v=95bbc86602587093cb70a303d6570afdd9efeec2e15a467d795961bcbc7899a9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
