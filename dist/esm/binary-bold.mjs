export const name="binary-bold";
export const id="dl_8d3c64d2893c49e9bd53";
export const url=new URL("../icons/math/functions-calculus/binary/binary-bold.svg?v=6c30aadc02eeea4becbdacdf07d6673d4d691c6248e06c91f991065e966e336e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
