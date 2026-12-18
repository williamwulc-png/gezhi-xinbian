# 展览数据说明

所有阅读页通过本地脚本与静态文件工作，不需要后端。网页不上传检索词、书签或游戏存档。

## 原刊与口径

年表依据《東アジア出版文化の研究》[《格致彙編》的出刊经纬一节及七个刊年的日期表](https://sucra.repo.nii.ac.jp/record/10798/files/KK000114.pdf#page=11)。两个刊年之间曾有停刊。刊年沿用原称，不以起始年份逐年累加。可同时参阅[澳门记忆的第一年藏品著录](https://www.macaumemory.mo/entries_f4d544cf45104607a95ac74fd24aa493?lgType=zh-cn)。

- [六十期核查](data/issues.tsv)逐期列出所见原刊号和原件。前两年主要使用哈佛藏本，后五年使用国图藏本。[扫描件来源](data/sources.tsv)含相应的馆藏说明和影印文件。
- 展厅图版为[第一年合订本](https://commons.wikimedia.org/wiki/File:Harvard_drs_433028266_格致彙編_v.1.pdf)的扫描第 7、13 页。天文镜版画原刊于第一卷《格致略論》，与第二年第一卷武昌读者谈天文镜的第 107 号按主题并置。圆形、线条、印章和页面裁切均属展览设计。
- [刊载次序及列界](data/columns.tsv)用流水号区分原刊重号。同一记录的分期刊答按刊载顺次保留。查找记录既可按期查阅，也可按原刊号查询。多次刊载的记录在一次 CSV 导出中只占一行，各刊次同时列出。
- [跨期交流证据](data/connections.tsv)列 8 组有新回应的讨论及续办、互引等不同类型。第 238 号有两条连向后文的记录。人物、物件相同无法单独证明互答。[问答与其他文章](data/references.tsv)给出相关图、文、告白的原件和说明。
- 文字识别、栏目切分、题意归纳与编排使用了自动化工具和 AI 辅助。实印编号、刊文与书影可在原件中核对。今拟题目、今译和关联说明不可作原刊引文。28 则节录与校记见[校读表](../原刊校读表.html)。

## 本地复算

在项目根目录使用 Python 3.10 或以上执行 `python exhibit/build.py`，只需标准库。脚本从根目录的 `collection.js` 读取检索文本及 216 页来源，与 333 次编号刊载的页、列界逐项对照。另取 g19 扫描第 34、35 页的无号回函，合计生成 431 个记录与页面的对应区域。横向两页合扫计一个扫描页。

列坐标取自 [columns.zip](data/columns.zip) 的逐列结果。脚本据原始坐标求框体并按页面宽、高归一化到 0–10000，第五个数为该页末在检索稿的字符偏移。Python SequenceMatcher 将原识别稿的分页点对齐到少量修订后的文字。定位框只指示大致范围。检索稿保留原识别问题，未恢复所有表格、图版、缺字和标点。如需复算初版切分，在空目录解压 columns.zip 后运行其中的 rebuild.py。展陈与游戏共用稍有修订的检索稿，如第 78 号的“第六第七下”。

检索先以 [OpenCC 单字表](https://github.com/BYVoid/OpenCC/blob/5c764a5a886f46eb365656ed91a0410d7162fac6/data/dictionary/TSCharacters.txt) 首项和少量旧字形对照生成匹配副本，逐词作包含匹配。多音、多义与地域用字可能漏检。生成的字符子集在 `index-data.js`，完整数据及 [Apache 2.0 许可](opencc/LICENSE)随附。展览标题字体为 [Noto Serif SC](https://github.com/google/fonts/tree/main/ofl/notoserifsc) 子集，按 [SIL OFL](../fonts/song-OFL.txt) 分发。
