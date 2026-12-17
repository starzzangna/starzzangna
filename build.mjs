import {readFile,writeFile,mkdir} from 'node:fs/promises'
import {marked} from 'marked'
const base='https://starzzangna.github.io/starzzangna/'
const posts=[
  {slug:'relay',name:'Relay',topic:'실시간 로그 복구',summary:'종료 이벤트가 먼저 도착해도 로그를 놓치지 않도록 SSE와 HTTP 응답을 합쳤습니다. 합성 로그 1만 건으로 목록 가상화의 효과도 측정했습니다.',
   diagram:'<b>1</b><b>2</b><b class="gap">3 누락</b><b>4 보류</b><span aria-hidden="true">→</span><b class="result">after=2</b>',
   caption:'4번을 받아도 연속으로 확인한 마지막 번호는 2번입니다.'},
  {slug:'gittrend-studio',name:'GitTrend Studio',topic:'URL과 데이터 버전',summary:'지난주 자료가 정정돼도 같은 비교표를 다시 여는 방법을 정리했습니다. 색인과 두 주의 상세 자료만 읽어 초기 JSON 용량을 76.9% 줄였습니다.',
   diagram:'<b>이번 주 v</b><span>+</span><b>지난주 base</b><span>+</span><b>후보 pick</b>',
   caption:'두 주의 버전과 후보를 함께 저장해야 같은 비교가 가능합니다.'},
]
const date='<time datetime="2026-12-17">2026. 12. 17.</time>'
function layout(title,summary,body,article,other){
  const root=article?'../':'./'
  return `<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title} · Frontend Notes</title>
<meta name="description" content="${summary}">
<link rel="canonical" href="${base}${article?article.slug+'/':''}">
<link rel="stylesheet" href="${root}style.css">
</head>
<body class="${article?.slug==='gittrend-studio'?'studio':''}" id="top">
<a href="#content" class="skip">본문으로 건너뛰기</a>
<header><nav aria-label="주요 메뉴"><a class="brand" href="${root}"><span aria-hidden="true">/&gt;</span>Frontend Notes</a><a href="https://github.com/starzzangna">GitHub ↗</a></nav></header>
<main id="content">${body}</main>
<footer><nav aria-label="글 탐색"><a href="#top">맨 위로 ↑</a>${other?'<a href="../'+other.slug+'/">'+other.name+' 글 읽기 →</a>':'<a href="https://portfolio-haseon.vercel.app/">포트폴리오 ↗</a>'}</nav></footer>
</body>
</html>\n`
}
for(const post of posts){
  const src=(await readFile('posts/'+post.slug+'.md','utf8')).replaceAll('\r','')
  const [heading,...lines]=src.split('\n')
  post.title=heading.replace(/^# /,'')
  const sections=[]
  const html=marked.parse(lines.join('\n')).replace(/<h2>(.*?)<\/h2>/g,(_,label)=>{
    sections.push(label)
    return '<h2 id="section-'+sections.length+'">'+label+'</h2>'
  }).replace(/<table>[\s\S]*?<\/table>/g,table=>{
    const wide=(table.match(/<th[ >]/g)||[]).length>=4
    return '<div class="table'+(wide?' wide':'')+'"'+(wide?' role="region" aria-label="가로로 읽는 표" tabindex="0"':'')+'>'+table.replace(/<th(?=[ >])/g,'<th scope="col"')+'</div>'
  }).replaceAll('<pre>','<pre tabindex="0" aria-label="TypeScript 코드">')
  const split=html.indexOf('<h2')
  const contents=sections.map((label,i)=>'<li><a href="#section-'+(i+1)+'">'+label+'</a></li>').join('')
  const body=`<article><div class="meta"><span>${post.name} · ${post.topic}</span>${date}</div>
<h1>${post.title}</h1>
${html.slice(0,split)}
<figure><div class="flow">${post.diagram}</div><figcaption>${post.caption}</figcaption></figure>
<details><summary>목차</summary><ol>${contents}</ol></details>
${html.slice(split)}</article>`
  await mkdir('docs/'+post.slug,{recursive:true})
  await writeFile('docs/'+post.slug+'/index.html',layout(post.title,post.summary,body,post,posts.find(p=>p!==post)))
}
const intro='프론트엔드 개발 과정에서 내린 결정과 코드, 측정 결과를 기록합니다.'
const list=posts.map(p=>`<article class="listing ${p.slug==='relay'?'':'studio'}"><div class="meta"><span>${p.name} · ${p.topic}</span>${date}</div><h2><a href="./${p.slug}/">${p.title} ↗</a></h2><p>${p.summary}</p></article>`).join('\n')
await writeFile('docs/index.html',layout('기술 글',intro,'<div class="meta">Frontend Developer</div><h1>프론트엔드 기술 글</h1>'+list))
