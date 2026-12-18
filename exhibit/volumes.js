'use strict';
const dates=['1876.02 — 1877.01','1877.02 — 1878.01','1880.02 — 1881.01','1881.02 — 1882.02','1890','1891','1892'];
const chronicle='https://sucra.repo.nii.ac.jp/record/10798/files/KK000114.pdf#page=11';
const noticeEntries={
 1:[159,'第一卷已收到八封信，只能先答两封。'],
 19:[72,'编辑说，还有约五十封来信等着回复。'],
 42:[129,'问答栏恢复。编者希望每封信只问一件事，便于安排篇幅。'],
 49:[188,'旧信积压多年，有人或已迁居。编辑另列上海三马路格致书室的收信办法。'],
 50:[145,'改为季刊后，仍有读者来信未及登完。'],
 56:[196,'本期稿件过长，未及刊登问答。']
};
function issueNote(k){
 const v=issues[k-1],n=noticeEntries[k];
 return `<div class="issueNote"><h3>${v.name}</h3><p>${escapeHTML(n?n[1]:v.note||('本期刊载 '+v.count+' 则编号问答，其中 '+v.first+' 则首次刊出。'))}</p>
 ${n?scanLink(n[0],'看编者说明'):''}${external(sourceInfo(v.url),'藏本说明')}${external(v.url,'扫描原件')}</div>`
}
function volumes(){
 const topCount=Math.max(...issues.map(v=>v.count));
 let k=0;
 return `<article class="wrap years"><h1>卷期年表</h1><p class="summary">七个刊年，六十期。前四年按月出刊，后三年改为季刊。每个长条代表一期，墨色的高度表示该期编号问答的刊载次数。</p>
 <div class="yearsKey"><span>刊载次数</span><span>无编号问答</span> <span>另有无号回函</span></div>
 ${dates.map((date,year)=>{
  const m=year<4?12:4;
  const list=issues.slice(k,k+m);
  const content=list.map(v=>{
   const n=++k,extra=n===38;
   return `<a href="${listURL({issue:n})}" class="volume${v.count?'':' noCount'}${extra?' supplement':''}" aria-label="${v.name} · ${v.count} 次${extra?'，另有回函':''}" title="${v.name}　${v.count} 次">
   <i style="--amt:${100*v.count/topCount}%"><b>${v.count||'—'}</b></i><span>${v.name.slice(3).replace('第','')}</span></a>`
  }).join('');
  const count=list.reduce((sum,v)=>sum+v.count,0);
  return `${year===2||year===4?'<div class="break"><span>停刊后复刊</span></div>':''}<div class="year"><div><h2>${list[0].name.slice(0,3)}</h2><p>${date}</p><small>${count} 次刊载</small></div><div class="volumes${year>=4?' seasons':''}">${content}</div></div>`
 }).join('')}
 <p class="tailnote">共 333 次编号刊载。第一年的分期作答按每次出现分别计算，跨期合读见<a href="#/all?tag=again">九则分期刊答</a>。刊年并非连续的公历年份。${external(chronicle,'刊期依据')}</p></article>`
}
function about(){
 return `<article class="wrap about"><div class="aboutIntro">
 <div><div class="date"><i></i>关于本展</div><h1>谁在给《格致汇编》写信？</h1>
 <p>1876 年，傅兰雅在上海编辑的《格致汇编》创刊。杂志刊载科学和工艺知识，也向读者征集问题。有人家里的水缸冻裂了，有人读了谈养蜂的文章，想在镇江试养，还有人读完前一年的回答，专程写信来商榷。</p>
 <p>“晚清来信”整理《格致汇编》“互相问答”栏的刊载文字。保存下来的是杂志编选、摘述过的来信与答复。没有刊出的私人信件，无法从篇数还原。</p></div>
 <button class="oldCover" data-plate="g0-7" aria-label="打开创刊号封面"><img src="exhibit/plates/g0-7.jpg" width="760" height="1212" alt="《格致汇编》第一年第一卷封面"></button>
 </div>
 <section><h2>总目里的 325 条怎样数</h2>
 <p><a href="#/issues">六十期</a>中有 50 期刊载编号问答，共计 333 次。<a href="#/all?tag=again">九则先问后答</a>各出现两次，合并后得到 <b>324 则</b>。实印号从 1 到 320，其中 <a href="#/all?tag=repeat">289、293、294、295</a> 各印给了两则不同内容。两次刊载与重号都保留在各自的卷期里。</p>
 <p>第四年第二卷另刊一篇<a href="#/letter/325">《答覆廈門陳君問》</a>，不带编号，也收进总目。每条网址末尾的数字是本站的记录号。若拿到原刊号，请直接在总目搜索。</p></section>
 <section><h2>读原刊与查证</h2>
 <p>前两个刊年主要使用哈佛大学藏本，后五年使用中国国家图书馆藏本。点书影下的藏本名可查文件说明，点“原件”可看外部 PDF。站内书影随网站提供。书影中的细框按竖排文字栏宽估计位置，跨页图表与短行可能落在框外。书影可放大、拖动。</p>
 <p>325 条刊文各有校读节录、白话对译与校记。点“白话对译”可逐段对读，点段首红字可定位书影。遇到编者转述、读者来稿和征题，依原刊体例标明。<a href="#/letter/10">有问无答</a>的地方保留原貌。</p>
 <p>节录据书影选取，今加标点，酌调异体字。校读与白话对译使用 AI 辅助，未经人工逐字复校。原刊旧说仅供历史阅读。题目、白话和关联说明均为今编，引用时请核对原页。识别稿由 RapidOCR 逐列识别、局部校改，仍有形近字误读和图表错序。</p>
 <p>检索把常见繁简字折合后逐字匹配，空格分开的词须同时出现。<a href="#/all?tag=respond">跨期回应</a>依据来信指明的前文、卷次或具体答法判断。仅有同一题材的两封信，无法据此断定一方读过另一方。</p>
 <p>首页天文镜图见创刊号《格致略论》第二图。第 107 号武昌王君的信谈到自用的天文镜，封面配图取其主题。${scanLink(159,'创刊问答说明')}</p></section>
 <section><h2>办刊游戏</h2><p><a href="./game.html">《格致新编》</a>从总目中抽取 <a href="#/all?tag=game">28 则</a>，重排为六期。办刊选择、任务和寄书结局为游戏设计。书签与游戏进度分别保存在当前浏览器，游戏可另存 JSON。</p></section>
 <section><h2>资料与下载</h2><div class="downloads">
 <a href="exhibit/data/readings.csv" download="晚清来信-325条节录与白话对译.csv">325 条节录与白话对译 CSV ${icon('download')}</a>
 <button data-action="json">全部记录与书影定位 JSON ${icon('download')}</button>
 <a href="exhibit/data/issues.tsv" download>六十期核查表 TSV ${icon('download')}</a>
 <a href="216页书影清单.csv" download>216 页书影清单 CSV ${icon('download')}</a>
 <a href="exhibit/data/sources.tsv" download>馆藏与底本 TSV ${icon('download')}</a>
 <a href="exhibit/data/connections.tsv" download>跨期交流证据 TSV ${icon('download')}</a>
 <a href="exhibit/data/references.tsv" download>问答与其他文章 TSV ${icon('download')}</a>
 <a href="exhibit/data/columns.zip" download>逐列识别与复算 ZIP ${icon('download')}</a>
 ${external('https://github.com/williamwulc-png/gezhi-xinbian','项目源码')}
 </div>
 <p class="credits">刊期依据 ${external(chronicle,'《東アジア出版文化の研究》出刊年表')}　${external('https://www.macaumemory.mo/entries_f4d544cf45104607a95ac74fd24aa493?lgType=zh-cn','澳门记忆藏品著录')}</p>
 <p class="credits">字形检索采用 ${external('https://github.com/BYVoid/OpenCC','OpenCC')} 逐字表，并补充少量旧字形。<a href="exhibit/opencc/LICENSE">Apache 2.0</a>　展览标题字使用 Noto Serif SC 子集。<a href="fonts/song-OFL.txt">字体许可</a></p>
 </section></article>`
}
