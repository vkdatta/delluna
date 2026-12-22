export const name="chess-knight-thin";
export const id="dl_b0bcbe2a034a4e118f8a";
export const url=new URL("../icons/icons/chess-knight/chess-knight-thin.svg?v=d4f77f4a2fadc46f1b6e0aae5a951b36b4de18550b4c0c150e657955fba4e4dd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
