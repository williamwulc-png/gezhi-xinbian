'use strict';
// The numbered items follow the printed questions. Numbers above 1000 bring material
// back to the desk, without counting the same question twice.
const titles={8:'自来火何以这样便宜？',1008:'张某的答稿到了',1062:'矿井图送到了',1069:'严君要的养蜂法',1156:'玻璃有图，验水待考'};
const titleOf=k=>titles[k]||F(idOf(k)).title;
const tasks={
 1:['查看黑猫来信','逆抚猫背，看看暗处的火星。','审看答稿'],
 2:['给水缸来信定题','同一封信，可以从水缸讲起，也可以从冰讲起。','翻到答稿'],
 8:['安排未有答稿的来信','本卷只登了张某的问句。先刊问题，还是等答稿到齐？','安排去处'],
 1008:['接上第一期的火柴问题','第一年第三卷终于刊答。张某想知道，机器究竟如何制出便宜的自来火。','读迟来的答复'],
 26:['决定是否公开退稿理由','《恩爱篇》原稿未刊。这里保留下来的，只有编辑的回函。','读退稿回函'],
 40:['给算题留多少篇幅','算式横排要留空，摆字、校字都费工。读者却想看详细解法。','看编辑怎样答'],
 42:['判断产地是否有据','软木从树皮上剥下。至于中国哪里有这种树，答者有多少把握？','核对用词'],
 46:['复算保命会的分摊','原答列了一笔十万人的账。请先核算，再决定用哪份答稿。','翻开账稿'],
 48:['区别冷却与凝固','傅君以水缸作比。可调阅本馆收过的裂缸一问，两封来信未明说互引。','核对寒暑表'],
 51:['审查未试过的方子','这份答稿译自西书。留意答者在结尾加的一句声明。','查看答稿'],
 62:['决定是否给井下图留版','广州读者已经见过探煤钻具。他想看的是找到煤以后的事。','查旧图'],
 63:['回应办刊长信','原信没有全文刊出。请调阅同署名的旧稿，决定下期怎样安排。','翻查第二期'],
 64:['对读凝固时的追问','贾君明说前卷未详。请比一比，两封问的是同一时刻吗？','把两答并排'],
 1062:['试排井下图','旧文画的是钻具。下一卷的开煤图说里，可找到工人如何在井下采煤。','查收图版'],
 69:['答复镇江养蜂人','读者看过第四卷谈养蜂获利的文章，想知道从哪里学养蜂。','核对第四卷'],
 73:['回查珍珠旧方','江君明引第七卷。褪黄与修复裂纹是两件事。','对读两份答稿'],
 76:['在两面余版上安排三篇稿','同署名读者对车速题提出异议。展开直行长解，看看它要占多少地方。','试排算题'],
 77:['安排三道退稿的复函','三道原题没有刊出，编辑是否也要公开退稿的理由？','对照退稿先例'],
 78:['拨动午炮，听钟校时','在十二声钟中试放午炮，看看与原答相差多久。','试对钟声'],
 1069:['给严君挑一幅图或列书目','第四卷先谈生计，第九卷有严君来信，第十、十一卷有《西国养蜂法》及续篇。','翻开蜂图'],
 113:['替杨君先配两册','来银只折四角半。编辑说明，类似的来函已有许多。','回看选稿原则'],
 155:['给同页的两份答稿定下预告','答者说篇幅已满。你要不要也向读者许下同样的承诺？','核对末句'],
 156:['区分两份预告','同一页上，答者两次推迟作答。陈君问的图说，编辑已经备好了吗？','同页对读'],
 159:['查两幅肖像的制法','读者指明了第二卷、第五卷的两幅像。翻开图版，再核对印法。','查画像'],
 173:['给铜镜假说定措辞','答者没有亲眼见过此镜。怎样让读者认出哪些话只是推测？','移镜看光'],
 1156:['检查“下次再论”','同页两份答复都说留待下次。下一卷里，究竟哪一项有了着落？','翻下一卷'],
 179:['处理新到的镜背见闻','胡君转述有人在镜背划线、画圈。旧答的把握有多大？','复查旧稿'],
 190:['对照第三幅肖像','第九卷刊有徐雪村像。制版和最后印到纸上，用的可是一回事？','对照三像'],
 201:['试读星光的长短两版','一次光亮要走许久，怎能每晚都见到？读读答者用什么来解释。','看长江水'],
 204:['给玻璃茄选一处着眼点','读者注意到玻璃茄的头与尾，受力时表现不同。','试一试图中玻璃茄'],
 208:['何君一信五问，先办瓶塞','何君一信五问，原刊刊出后三问。先核对瓶塞，再决定其他两问的去处。','翻出福州旧问'],
 239:['择一张旧笺，给象皮作注','三张旧笺写了两种字形。挑一处，给船头防撞之问作注。','独立审答']
};
const O=(id,label,summary='',extra={})=>({id,label,summary,...extra});
const omit={private:true}, plate=p=>({plate:p});
const byKey=(k,dict)=>dict[val(k)]||dict.other||'';
function choices(k){
 switch(k){
 case 1:return [O('fire','收下黑猫来信','天冷时在暗处观察，光、声与触感都留在这封来信里。')];
 case 2:return [O('jar','为什么水缸会冻裂？','裂缸之问起于家中天寒。后来的寒暑表一问也会从裂缸说起。',{retitle:'为什么水缸会冻裂？'}),O('ice','水结成冰，体积会怎样？','原答用九与十之比说明水结冰后膨胀。这是原刊所用的数值。',{retitle:'水结成冰，体积会怎样？'})];
 case 8:return [O('ask','先刊问题','张某此问尚待答稿，俟后卷补登。',{questionOnly:true}),O('hold','暂留案头','这期不登，等到答稿齐备再合刊。',omit)];
 case 1008:return val(8)==='ask'?[O('later','接续第一期','上期张某问自来火价廉之故，今接前问。答中未列机器名称。',{answerOnly:true}),O('repeat','重列问题，附未答按语','前问仍有一层未答。究竟何种机器，尚待考明。')]:[O('whole','问答一并刊出','答了何以价廉，未列机器名称。问见第一卷，答见第三卷。'),O('brief','改题，只谈成本','原答未说明机器名称，改题只谈大量生产如何影响价格。',{retitle:'为何造得越多，卖得越便宜？'})];
 case 26:return [O('open','刊出退稿理由','让来稿人知道本刊主要收格致之学。'),O('private','私复，不公开稿名','不在刊内公开这份回函。',omit)];
 case 40:return [O('long','给田题留整页','三角田无法合拢。原答另提弧线的可能，附图比较两种情形。',{long:true}),O('short','择要作答','算学只占格致一门，先给其他来问留些篇幅。'),O('book','引读算书','据原答，读者亦可查江南制造局所刻《代数术》。')];
 case 42:return [O('hill','保留“想”字','将南方山林一说作为推测刊出。'),O('care','只答已经知道的','软木取自树皮。至于中国何处有此树，尚待访查。',{rewrite:true}),O('hold','等地方见闻','先不刊，等有新材料再办。',omit)];
 case 46:return [O('fix','按复算改答','十万人共备银一百五十二万一千两，均摊每人十五两二钱一分。',{rewrite:true}),O('note',val(40)==='long'?'附校记，田题移下期':'照录，另附校记','照原列人数和总额复算，每人合十五两二钱一分。刊本数字有出入，原因待考。'),O('defer','照录，合订时再核','原刊数字存疑，留待合订复核。')];
 case 48:return [O('distinguish','加注两种情形','水说的是结冰后体积增大，水银只说渐冷收缩，冻住时如何仍待考。'),O('simple','刊出原答','按原刊对比水与水银。')];
 case 51:return [O('caveat','把未经验明提到题首','原答明言未试过，读旧方时请留意。',{retitle:'一份未试的珍珠复白方'}),O('end','保留末尾声明','如原刊，在结尾说明此方未经答者试验。')];
 case 62:return [O('promise','给矿井图预留整页','下期留一页刊井下图。其他长稿进来时，得再想法子腾版。'),O('refer','只列书目，暂不约期','江南制造局已有《开煤要法》，书中也少井下专图，容再访查。',{rewrite:true})];
 case 63:return [O('math','给算学留整页','下期优先排一道算题的详细推演。'+(val(62)==='promise'?'须与已约的矿井图协调。':''),{rewrite:true}),O('balance','先排算题短答','算学之问宜撮要刊出，给各门来信留些地方。',{rewrite:true}),O('invite','照原答邀他投稿','邀亦爱莲室主人明年每月赐稿一二篇。下期不先许版面。')];
 case 64:return [O('follow',val(48)==='simple'?'补足前答':'续写题下注','续前期寒暑表。贾君追到凝固的一刻，答者列出数值，指出水银冻后收缩。'),O('side','并列两份答稿','把逐渐冷却与已经凝固放在一起读。',{paired:48})];
 case 1062: return [O('full',val(62)==='promise'?'兑现整页约定':'增刊矿井图','将井下采煤图排进本期整页。',plate(165)),O('later',val(62)==='promise'?'改期并说明':'下期再附图','矿井图改在第五期刊出，本期留下预告。')];
 case 69:return [O('track','留下寻图条','第四卷只谈养蜂生计，等《西国养蜂法》再补图。'),O('index','编入旧文索引','先为严君指出第四卷的文章，后文到馆时接续索引。')];
 case 73:return [O('pair','与珍珠一问对读','江君从珍珠联想到象牙。两问涉及不同材料，不能照搬前方。',{paired:51}),O('separate','单独说裂纹','据原答，复白与修复旧裂纹是两件事。',{retitle:'象牙旧裂纹能补吗？'})];
 case 76:{
  const full=val(1062)==='full';
  const long=O('long','刊出直行长解',full?'把矿井图延至第五期，保留本期预告。':'本期整页用于重排原解。',{long:true});
  const short=O('short',val(63)==='math'?'改排摘要，说明变动':'刊出推演摘要','按原解，马车与火轮车的速度之比为一比三又二分之一。',{rewrite:true});
  const both=O('move','两件都刊，校钟改期','长解与井下图同刊，第78则排到第五期。',{long:true});
  return [...(val(63)==='math'?[long,short]:[short,long]),...(full?[both]:[])]
 }
 case 77:return [O('show','公开两种退稿理由','前两题嫌浅，第三题于算理不合。原题未刊。'),O('return','只回复来稿者','只省出一则短讯的位置，原刊回函存入图鉴。',omit)];
 case 78:return [O('chime',val(76)==='move'?'移到第五期':!val(76)?'先留一面给校钟':'刊入第四期','原刊取第一响。试编校钟，'+noonReceipt())];

 case 1069:return [O('picture','刊三蜂图','第四卷说生计，第十卷刊养蜂法，第十一卷续谈蜂房。两篇未明言为严君而作。'+beeLegend+'。',plate(199)),O('reference','只列卷页','第一年第四卷谈获利，第十卷载《西国养蜂法》，第十一卷见续篇。'),O('comb','依文绘蜂房','第十一卷说「'+hivePhrase+'」。原文比较方形、等边三角形和六面形。今据文字绘图，并非原刊插图。',plate(206))];
 case 113:return [O('letter','照原刊公开回函','本馆屡遇此事，故列出一封订户来函为例。'),O('notice','改作订阅通告','寄款请先看折价是否足额，并备邮资。款额不足，卷数随之减少。',{rewrite:true,noQuestion:true,retitle:'请订户留意来款与邮资'}),O('private','私下复信','订刊的事单独办理，不占问答栏。',omit)];
 case 155:return [O('promise','照录下次再论','留下了核查后文的责任。'),O('open','不约期限','验水一问尚待详考，暂存于此。',{rewrite:true})];
 case 156:return [O('promise','预告两张图','待下期查收玻璃瓶和玻璃片图说。'),O('index','等图到再说明','本期只录问题，见到图版再为读者指路。',{questionOnly:true})];
 case 159:return [O('li','附李中堂像','照片送伦敦，由画工画在石版上。',plate(213)),O('ren','附李壬叔像','以第二幅像示例，留意画工与印工的分别。',plate(214)),O('plain','专谈印工','两图均由照片转画石上，原图可查第二年第二、第五卷。'+(beeChoice()?woodNames[beeChoice()]+'占余版，本篇只刊印法。':''))];
 case 173:return [O('guess','保留金属假说','按原刊保留两种金属合成一镜的猜想。'),O('reserve','题前标明推测','以下为推想，答者未见原物。',{retitle:'镜背透花一说，待考'}),O('seek','请读者征解','镜背有纹，光中亦能见纹。其故尚待详查，愿闻亲见者之说。',{rewrite:true})];
 case 1156:return [O('both','吹瓶、磨片双图','《造玻璃法》两幅都排入第六期。验水的专答尚未查到。',{plate:176,plate2:178}),O('bottle','刊吹瓶图','下一卷有制玻璃图说。验水一问的专答暂未核得。',plate(176)),O('grind','刊磨片图','另一幅图画了轮磨玻璃。验水一问的专答暂未核得。',plate(178)),O('links','列两图出处','《造玻璃法》见第二年第七卷。验水一问另记待考。')];
 case 179:return val(173)==='seek'?[O('news','将胡君所闻列作新材料','有人在镜背划圈，胡君转述此事。仍待亲见者补证。',{rewrite:true}),O('compare','并列两卷历史原答','历史刊本曾提出假说，后来承认只是推测。',{paired:173})]:[O('clarify',val(173)==='guess'?'补入前说存疑的声明':'补充前期的存疑说明','胡君只是转述，不足以断定铸法。仍待亲见者解释。'),O('compare','并列前后答复','旧说与新见闻并存，读者可核原页。',{paired:173})];
 case 190:return [O('plate','附上徐雪村像','照片制成钢版，再由钢版印样转到石版。',plate(215)),O('compare','合列两种版法','前两像由照片转画石上。此像先刻钢版，又转石印。',{paired:159})];
 case 201:return [O('river','保留长江比喻','以水从源头流到江口所需的时间，譬喻星光的行程。'),O('direct','用一句话直接说明','今夜所见星光，早在多年以前就已经出发了。',{rewrite:true})];
 case 204:return [O('intact','随文印全形','来信先说敲击不易破碎。图照来信所述今绘。',{retitle:'玻璃茄，大头为何不易碎？',frame:'whole'}),O('shard','随文印碎裂','来信形容声如爆竹。图取折尖的一刻，照来信今绘。',{retitle:'玻璃茄只断尖，为何全碎？',frame:'broken'}),O('phenomenon','从断尾现象入题','把读者的观察放在题首，原刊的解释可回看书影。',{retitle:'玻璃茄只断尖，为何全碎？'}),O('craft','从玻璃工艺入题','答稿从制作时的骤冷说起。这是旧刊记载，切勿仿做。',{retitle:'玻璃茄从何而来？'})];
 case 208:{
  const note=byKey(42,{hold:'与此前未刊的福州原问同列。',hill:'前期提到山林只是推测，现补何君所见。',care:'何君所引“山林”来自历史刊本。本刊此前未断定产地。'});
  const paired=val(42)==='hold'?42:0;
  return [O('cork',paired?'两地来信并刊':'只刊软木一问',note+'是否同种，尚待核实。',{paired}),O('list','其余两问存目',note+'同函另及电报、性善性恶。',{paired}),O('seek','并列两地，征样',note+'两地所说可合为一物吗？愿得木段和全树图，候明者寄来比勘。',{paired:42}),O('scope','附其余问的取舍',note+'电报另有原答，论性一问超出本栏，原刊未详覆。',{paired})]
 }
 case 239:return [O('reader','只刊船头原问','郭君想减轻碰撞，答者忧虑行船。'),O('root','夹注 · 材料从哪里来','第一年第三卷第十二则答中写「所謂輭象皮者係樹汁」。本刊将「象皮」对译作橡胶。',{cite:8}),O('stopper','夹注 · 瓶塞的异文','第一年第六卷第四十二则答中另有「又有以像皮爲塞代之」。此处「象皮」和「像皮」均对译作橡胶。',{cite:21}),O('limit','让材料的局限作标题','原刊答者认为，包得太厚又会妨碍行船。',{retitle:'象皮虽有用，厚裹恐碍船行'})]
 }
}
function contextFor(k){
 const pick=a=>state.answers[a]?.label||'尚未办理';
 switch(k){
 case 1008:return '第一期你选了“'+pick(8)+'”。'+(val(8)==='ask'?'已经刊问，可直接续答。':'问题还没见报，要把前问一同交排。');
 case 48:return '创刊号的题目是《'+(state.answers[2]?.retitle||titleOf(2))+'》。傅君也举了水缸的例子。';
 case 63:return '同一署名曾来问算学。你当时选了“'+pick(40)+'”。'+(val(62)==='promise'?'下期还约了一页矿井图。':'暂无矿井图的版面约定。');
 case 64:return val(48)==='simple'?'你的前答未单列凝固时刻。贾君追问的正是这一点。':'你上回特意区分两种情形。贾君此番要的是凝固时的数值。';
 case 1062:return val(62)==='promise'?'上期已经许诺本期刊图。':'上期没有限定刊期。图已到馆，只排本期或下期都来得及。';
 case 73:return '你在前期选择了“'+pick(51)+'”。江君从珍珠说到象牙，旧方却没有经过答者亲试。';
 case 76:return '前定“'+pick(63)+'”。'+(val(1062)==='full'?'此期整页已给矿井图，长解会挤掉一篇。':'矿井图已改期，整页可用。');
 case 77:return (val(76)==='short'?'车速题只排了摘要。':'刚刚为车速题让出一整页。')+'这次没留下题面，能公开的是拒稿的理由。';
 case 78:return val(76)==='move'?'为容纳矿井图和长解，这封办完后会随第五期刊出。':'这一封没有长篇推演，听一听十二声钟就能对照。';
 case 1069:return '你先前“'+pick(69)+'”。图说和续篇都已找到。';
 case 113:return '先前《恩爱篇》你选了“'+pick(26)+'”。这封也与格致无关，却关系到许多订户。';
 case 1156:return '验水“'+pick(155)+'”，制玻璃“'+pick(156)+'”。玻璃图说两帧可查，验水专答在下卷暂未核得。';
 case 179:return byKey(173,{guess:'你保留了金属假说。原刊在这一卷承认前说未必确实。',reserve:'你已经标过“推测”。这份转述能补充什么？',seek:'你先前只征解，未刊金属假说。胡君未说见过前答。'});
 case 190:return '前期“'+pick(159)+'”。原答直接拿两幅李氏像比较，不能据此断定读者之间有通信。';
 case 208:return byKey(42,{hill:'你刊出了山林推测。何君见到的树却生在江溪边。',hold:'福州原问仍在搁置。何君引的是历史刊本，可把两地来问并在一起。',care:'你没有写产地。何君所引的“山林”二字来自历史刊本。'});
 default:return ''
 }
}
function movedTriangle(){return val(40)==='long'&&val(46)==='note'&&!!state.steps[46]?.pressed}
function columns(i){
 const ids=books[i][2].filter(k=>done(k)&&!state.answers[k].private);
 const moved=(k)=>k===40?movedTriangle():k===1062?(val(1062)==='later'||val(76)==='long'&&val(1062)==='full'):k===78&&val(76)==='move';
 let print=ids.filter(k=>!moved(k));
 if(i===2&&movedTriangle())print=[40,...print];
 if(i===4)print=[...[1062,78].filter(moved),...print];
 return print
}
const longText={40:'若一边百丈，另两边相加仅九十五丈，两腰拉成直线仍差五丈。若改为百丈长的弧，弧两端的直线距离随之缩短，有可能小于两腰之和。原答说这就成了另一题，解法须用代数式，刊内不便排印。下图弧度今拟，题中没有给定。',76:'以 x 表原答中的“天”。两车的速度比既为 5 比 (14 + x)，又为 4x 比 (35 + 4x)。交叉相乘，4x² + 36x = 175，配方得 (2x + 9)² = 256。取正值，x = 3.5，故两车速比为 5 比 17.5，即 1 比 3.5。此处改用现代符号转述。'};
// Source leaves for editorial follow-ups, including the pictures not chosen for print.
function onward(k){
 return ({1062:[[165,'井下采煤']],1069:[[198,'第四卷 · 生计'],[199,'第十卷 · 养蜂'],[206,'第十一卷 · 蜂房']],1156:[[176,'吹瓶'],[178,'磨片']]})[k]||[]
}
function manuscript(k){
 const n=idOf(k),f=F(n),r=readings[n],a=state.answers[k],z=a.paired?readings[a.paired]:null;
 const noQ=a.answerOnly||a.noQuestion, noA=a.questionOnly;
 let q=noQ?'':r.q,qt=noQ?'':r.qt,ans=noA?'':a.rewrite?a.summary:r.a,at=noA||a.rewrite?'':r.at;
 let note=a.rewrite?'':a.summary;
 let p=a.plate||0;
 if(k===1062||k===1069||k===1156){
  q='';qt='';ans='';at='';
  if(k===1062){
    const late=a.id==='later'||val(76)==='long';
    const promise=val(62)==='promise';
    p=165;note=(late&&promise?'第三期曾约下期刊图，为容纳长解推迟一册。':promise?'如第三期所约，附井下图。':'附广州读者所问井下图。')+'图见第一年第九卷《西国开煤略法》。'
  }
  if(k===1069&&val(69)==='track'&&a.id==='reference')note+=' 上期曾为严君寻图，今只列出处，三蜂图可从第十卷查得。';
 }
 if(k===76&&a.long)note='据原答节述。将两种车速对应的里数同列，解得三又二分之一。马车与火轮车速度之比为一比三又二分之一。附页列今解，直行原解见书影。';
 if(k===76){
  if(a.long&&val(62)==='promise'&&val(1062)==='later')note+=' 广州所约井下图，推迟一册。';
  if(!a.long)note=(val(63)==='math'?'前约刊长解，今让版给井下图，先登答数。':'本期只登答数。')+'直行原解见第七十六则。';
 }
 if(k===1156&&done(190)){
   if(val(1156)==='both')note='陈君所问吹瓶、磨片，各有一图。第二年第七卷《造玻璃法》可查。';
   if(['bottle','grind'].includes(val(1156))){
     const other=val(1156)==='bottle'?'磨片':'吹瓶';
     note=(val(156)==='promise'?'更正预告 · 原约两帧，今为徐像让出一面。':'本期为徐像留一面。')+other+'图另见第二年第七卷《造玻璃法》。';
   }
   if(val(155)==='promise')note+=' 验水前约，暂未核见专答。';
 }
 if(k===42||k===1008){
  const code=k===42?shop().corkWord:shop().fireWord;
  const word=k===42?corkTerm(code,true):['其價甚廉','是何機器','機器為之'][code];
  if(word)note+='　圈点 · '+(k===42?'原答':'原问')+'「'+word+'」';
 }
 const m=state.steps[k]?.excerpt;
 if(m){
  const [x,where]=m.split('-');
  const snippets={48:'水銀過冷則縮',64:'水銀既凍後，或縮或漲',51:'向未試過',73:'象牙器已有裂紋者，無法能治之',155:'下次再論',156:'并圖兩張已經備好',173:'若將兩種金類合成一鏡',179:'前卷之答，不過為隨意說出',42:'想中國之南數省有山林之處，應能產此樹',208:'但生江溪之間，非產山林之上'};
  if(snippets[x]&&readings[x][where].includes(snippets[x]))note+='　眉批 · 第'+x+'则「'+snippets[x]+'」。';
 }
 const illustration=k===40&&a.long?{arc:shop().curve??91}:k===179&&validStroke(shop().mirror)?{drawing:shop().mirror.map(t=>t.slice())}:{};
 return {k,n,...illustration,frame:a.frame||'',cite:a.cite||0,refUrl:a.cite?src(a.cite).url:'',title:a.retitle||titleOf(k),who:f.who,art:f.art,issue:historic(n),q,qt,a:ans,at,qurl:src(r.qp).url,aurl:src(r.ap).url,decision:a.rewrite?'试编改答':a.label,summary:note,plate:p,plateUrl:p?src(p).url:'',plate2:a.plate2||0,plate2Url:a.plate2?src(a.plate2).url:'',paired:a.paired||0,prior:z?z.q:'',priorT:z?z.qt:'',oldA:z?z.a:'',oldAT:z?z.at:'',long:!!a.long,longText:a.long?longText[k]:null}
}
function draftIssue(){
 const i=state.part,ids=columns(i),lead=ids.includes(state.lead)?state.lead:ids[0];
 const pages=[lead,...ids.filter(k=>k!==lead)].filter(Boolean).map(manuscript);
 return {index:i+1,name:books[i][0],note:state.note,pages}
}
function extraLeaf(s=state){
 const id=possibleAdd.find(a=>a.slice(1).join('　')===s.add)?.[0];
 if(id===76)return {num:76,text:longText[76],src:36};
 if(id===156)return {num:156,plates:[176,178]};
 if(id===159)return {num:159,plates:[(s.answers[159]?.id==='ren'||s.answers[159]?.id==='plain'&&s.bench?.portrait===1)?214:213,215]};
 return null
}
function addendumHTML(){
 const last=extraLeaf();
 if(last?.text)return '<p>'+esc(last.text)+'</p>'+source(last.src,'对照原解');
 if(last?.plates)return '<div class="annexImages">'+last.plates.map(n=>woodLift(n)).join('')+'</div>';
 return ''
}
function exportData(issues=state.issues){
 const full=issues===state.issues&&issues.length===6,extra=full?extraLeaf():null;
 const result={cover:state.cover,editor:state.editor,endnote:full?state.endnote:'',add:full?state.add:'',errata:full?[state.errata,boundRecord()].filter(Boolean).join('　'):'',issues,extra};
 if(full&&state.post?.books?.length===4){
   const lines=postLines(issues),slips=lines.filter(l=>l.slip).map(l=>('《'+l.name+'》'+l.missing[0])).concat(looseGifts(issues,dispatch()).map(p=>p.label));
   result.charge=postTitle()+'。'+(slips.length?'另附'+slips.join('、')+'。':'')+'据第113则“只寄四卷”试配，期号今拟。'
 }
 return result
}
