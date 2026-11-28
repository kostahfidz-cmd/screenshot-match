export function pageHead(title: string, description: string) {
  return {meta:[{title:`${title} · My Tahsin`},{name:'description',content:description},{property:'og:title',content:`${title} · My Tahsin`},{property:'og:description',content:description},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]};
}
