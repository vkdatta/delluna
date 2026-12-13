export const name="brackets-curly-thin";
export const id="dl_77ea1853c78748a99a4c";
export const url=new URL("../icons/text-editing/formatting/brackets-curly/brackets-curly-thin.svg?v=343212c4269d1ab7b38fb7e6cb7049139629a7637731c58ba09f7428ff05e908",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
