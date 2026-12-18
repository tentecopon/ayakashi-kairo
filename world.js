const regions = ['北海道・東北','関東','中部','近畿','中国','四国','九州・沖縄'];
const elements = {
  fire: ['火','火の粉','#fb916c','wind'],
  water: ['水','水しぶき','#71c9f7','fire'],
  wind: ['風','つむじ風','#91dda3','earth'],
  earth: ['土','岩つぶて','#edc887','water'],
  spirit: ['霊','月の波動','#bfa4fb',null]
};
const entries = [
  ['北海道','コロポックル','蕗の葉の森','wind','leaf','大きな蕗の葉を傘にする小さな森の住人。',{
    sprite:'art/koropokkuru-sprite.webp',
    portrait:'art/koropokkuru-portrait.webp',
    portraitAlt:'雨上がりの森で、大きな蕗の葉を傘にするコロポックル'
  }],
  ['青森県','赤舌','津軽の水門','water','oni','黒雲から赤い舌をのぞかせる怪異。水門の上で旅人を待ち構える。',{
    sprite:'art/akashita-sprite.webp',
    portrait:'art/akashita-portrait.webp',
    portraitAlt:'津軽の水門の上で、黒雲から赤い舌をのぞかせる赤舌'
  }],
  ['岩手県','座敷わらし','遠野の古民家','spirit','ghost','古い家に住みつき、家人に福を運ぶとされる。',{
    sprite:'art/zashiki-sprite.webp',
    portrait:'art/zashiki-portrait.webp',
    portraitAlt:'遠野の古民家の座敷で、手まりを持つ座敷わらし'
  }],
  ['宮城県','タンコロリン','仙台の柿の小径','earth','oni','古い柿の木が大入道に化けるという、仙台に伝わる怪異。',{
    sprite:'art/tankororin-sprite.webp',
    portrait:'art/tankororin-portrait.webp',
    portraitAlt:'夕暮れの柿の木の下に立つ、柿の頭をしたタンコロリン'
  }],
  ['秋田県','なまはげ','男鹿の岩山','fire','oni','男鹿に伝わる来訪神をモチーフにした、炎をまとう守り手。',{
    sprite:'art/namahage-sprite.webp',
    portrait:'art/namahage-portrait.webp',
    portraitAlt:'雪の男鹿で、藁の蓑と赤い面をまとったなまはげ'
  }],
  ['山形県','雪女','雪灯りの峠','water','ghost','雪にまぎれて歩く、白い衣のあやかし。',{
    sprite:'art/yuki-onna-sprite.webp',
    portrait:'art/yuki-onna-portrait.webp',
    portraitAlt:'吹雪の峠にたたずむ、雪の結晶の髪飾りをつけた雪女'
  }],
  ['福島県','黒塚','安達ヶ原の岩屋','spirit','ghost','二本松の安達ヶ原に伝わる鬼婆をモチーフにした怪異。黒塚は鬼婆の墓とされる。',{
    sprite:'art/kurozuka-sprite.webp',
    portrait:'art/kurozuka-portrait.webp',
    portraitAlt:'安達ヶ原の岩屋の前で、灯りを手にした黒塚の鬼婆'
  }],
  ['茨城県','夜刀神','行方の谷戸','earth','dragon','常陸の行方に伝わる、頭に角を持つ蛇の神。',{
    sprite:'art/yatonokami-sprite.webp',
    portrait:'art/yatonokami-portrait.webp',
    portraitAlt:'朝霧の行方の谷戸でとぐろを巻く、角を持つ夜刀神'
  }],
  ['栃木県','百目鬼','宇都宮の怪異坂','spirit','oni','宇都宮に伝わる、無数の目を持つ鬼。闇の中でいくつもの目が光る。',{
    sprite:'art/dodomeki-sprite.webp',
    portrait:'art/dodomeki-portrait.webp',
    portraitAlt:'宇都宮の石段で全身の目を光らせる百目鬼'
  }],
  ['群馬県','分福茶釜','茂林寺の参道','fire','fox','館林の茂林寺にゆかりのある、茶釜に化けた狸。手足と尻尾をのぞかせる。',{
    sprite:'art/bunbuku-sprite.webp',
    portrait:'art/bunbuku-portrait.webp',
    portraitAlt:'落ち葉の舞う茂林寺の参道で茶釜に化けた狸'
  }],
  ['埼玉県','夜道怪','提灯の山道','spirit','ghost','夜道で人を驚かすとされる旅装束の怪異。',{
    sprite:'art/yomichikai-sprite.webp',
    portrait:'art/yomichikai-portrait.webp',
    portraitAlt:'夜の山道で提灯を下げる、笠をかぶった旅姿の夜道怪'
  }],
  ['千葉県','手長婆','南房総の洞穴','water','oni','海辺の洞穴に住むとされる老婆。長い腕を浜まで伸ばして貝を採るという。',{
    sprite:'art/tenagababa-sprite.webp',
    portrait:'art/tenagababa-portrait.webp',
    portraitAlt:'南房総の海辺の洞穴から長い腕を伸ばす手長婆'
  }],
  ['東京都','お岩さん','四谷の夜道','spirit','ghost','四谷怪談に登場する怨霊。四谷の夜道で、揺らぐ灯りの向こうに姿を見せる。',{
    sprite:'art/oiwa-sprite.webp',
    portrait:'art/oiwa-portrait.webp',
    portraitAlt:'雨上がりの四谷に浮かぶ、白い着物のお岩さん'
  }],
  ['神奈川県','五頭龍','江の島の潮窟','water','dragon','江の島の伝説をモチーフにした、潮を操る龍。',{
    sprite:'art/gozuryu-sprite.webp',
    portrait:'art/gozuryu-portrait.webp',
    portraitAlt:'江の島の潮窟から五つの首をもたげる青緑の龍'
  }],
  ['新潟県','団三郎狸','佐渡の二つ山','earth','fox','佐渡の二つ山に住むと伝わる化け狸。人に金を貸したという話も残る。',{
    sprite:'art/danzaburo-sprite.webp',
    portrait:'art/danzaburo-portrait.webp',
    portraitAlt:'佐渡の二つ山で銭袋を手にする、藍色の羽織の団三郎狸'
  }],
  ['富山県','クタべ','越中立山の山道','spirit','oni','越中立山に現れ、疫病の流行を予言したとされる霊獣。人の顔と獣の体を持つ。',{
    sprite:'art/kutabe-sprite.webp',
    portrait:'art/kutabe-portrait.webp',
    portraitAlt:'朝霧の立山に現れた、人の顔と白い獣の体を持つクタべ'
  }],
  ['石川県','猿鬼','能登の岩窟','earth','oni','能登の岩窟に住み、手下の鬼を従えて里を荒らしたと伝わる鬼。',{
    sprite:'art/saruki-sprite.webp',
    portrait:'art/saruki-portrait.webp',
    portraitAlt:'能登の岩窟で待ち構える、赤い顔と太い腕の猿鬼'
  }],
  ['福井県','人魚','若狭の浜','water','dragon','若狭の八百比丘尼伝承にも登場する海の生き物。',{
    sprite:'art/wakasa-ningyo-sprite.webp',
    portrait:'art/wakasa-ningyo-portrait.webp',
    portraitAlt:'月明かりの若狭の海を泳ぐ、銀色の尾の人魚'
  }],
  ['山梨県','蟹坊主','長源寺の夜','water','spider','山梨市の長源寺に伝わる、旅の僧に退治されたという大蟹の怪異。',{
    sprite:'art/kanibozu-sprite.webp',
    portrait:'art/kanibozu-portrait.webp',
    portraitAlt:'雨上がりの長源寺に現れた、数珠を巻いた大蟹の蟹坊主'
  }],
  ['長野県','鬼女紅葉','戸隠の岩屋','fire','oni','戸隠に伝わる紅葉の物語をモチーフにした鬼女。',{
    sprite:'art/kijo-momiji-sprite.webp',
    portrait:'art/kijo-momiji-portrait.webp',
    portraitAlt:'戸隠の岩屋の前に立つ、紅葉柄の着物の鬼女紅葉'
  }],
  ['岐阜県','両面宿儺','飛騨の岩窟','earth','oni','飛騨の伝承にも登場する、二つの顔を持つ異形。',{
    sprite:'art/ryomen-sukuna-hida-sprite.webp',
    portrait:'art/ryomen-sukuna-hida-portrait.webp',
    portraitAlt:'飛騨の岩窟に立つ、二つの顔と四本の腕を持つ両面宿儺'
  }],
  ['静岡県','だいだらぼっち','ダイラボウの草原','earth','oni','山をまたぐほど大きな巨人。静岡のダイラボウの山頂は、その左足の跡だといわれる。',{
    sprite:'art/daidarabocchi-sprite.webp',
    portrait:'art/daidarabocchi-portrait.webp',
    portraitAlt:'富士山を背に、ダイラボウの草原をまたぐだいだらぼっち'
  }],
  ['愛知県','磯天狗','南知多の夜磯','fire','flame','南知多の海から飛んでくる火の玉。通り過ぎたあと、漁師の魚が消えていたという。',{
    sprite:'art/isotengu-sprite.webp',
    portrait:'art/isotengu-portrait.webp',
    portraitAlt:'南知多の夜の海を飛ぶ、三つの火の玉の磯天狗'
  }],
  ['三重県','一目連','多度山の風道','wind','dragon','伊勢の多度山にゆかりのある風の神。ひとつの目を光らせ、山道に突風を起こす。',{
    sprite:'art/ichimokuren-sprite.webp',
    portrait:'art/ichimokuren-portrait.webp',
    portraitAlt:'多度山の風をまとい、一つの金色の目を光らせる一目連'
  }],
  ['滋賀県','三上山の大百足','三上山の峰','earth','dragon','俵藤太の伝説に登場する、山を巻くほど大きな百足。',{
    sprite:'art/mikami-omukade-sprite.webp',
    portrait:'art/mikami-omukade-portrait.webp',
    portraitAlt:'夜の三上山に巻きつく、赤い甲殻を持つ大百足'
  }],
  ['京都府','鞍馬天狗','鞍馬の杉道','wind','bird','鞍馬山を舞う風の使い手。',{
    sprite:'art/kurama-tengu-sprite.webp',
    portrait:'art/kurama-tengu-portrait.webp',
    portraitAlt:'月夜の鞍馬の杉道に舞い降りる、羽団扇を手にした鞍馬天狗'
  }],
  ['大阪府','茨木童子','月下の古橋','fire','oni','鬼の物語に登場する童子。古橋の上で腕試しを好む。',{
    sprite:'art/ibaraki-doji-sprite.webp',
    portrait:'art/ibaraki-doji-portrait.webp',
    portraitAlt:'月下の古橋で拳を構える、白髪で赤い肌の茨木童子'
  }],
  ['兵庫県','長壁姫','姫路城の天守','spirit','court','姫路城の天守に住むと伝わる妖。夜更けの天守で、訪れた者の前に姿を現す。',{
    sprite:'art/osakabehime-sprite.webp',
    portrait:'art/osakabehime-portrait.webp',
    portraitAlt:'姫路城の天守に現れた、扇を持つ紫の装束の長壁姫'
  }],
  ['奈良県','一本だたら','奥吉野の山道','earth','oni','奈良の南の山々に現れる一本足の妖怪。深い山道に、大きな足跡を残す。',{
    sprite:'art/ippon-datara-sprite.webp',
    portrait:'art/ippon-datara-portrait.webp',
    portraitAlt:'雪の奥吉野の山道に立つ、一つ目で一本足の一本だたら'
  }],
  ['和歌山県','八咫烏','熊野の森','wind','bird','熊野とゆかりのある三本足の烏。道を照らす。',{
    sprite:'art/yatagarasu-sprite.webp',
    portrait:'art/yatagarasu-portrait.webp',
    portraitAlt:'熊野の森に光が差す中、三本の足を広げて舞う八咫烏'
  }],
  ['鳥取県','七尋女房','伯耆の暮れ道','spirit','ghost','山陰に伝わる背の高い女の怪異。夕暮れの道で、ひそかに笑い声を響かせる。',{
    sprite:'art/nanahiro-nyobo-sprite.webp',
    portrait:'art/nanahiro-nyobo-portrait.webp',
    portraitAlt:'夕暮れの伯耆の道に立つ、長い黒髪と紫の着物の七尋女房'
  }],
  ['島根県','次第高','石見の山道','earth','oni','石見の山道に現れる怪異。見上げれば見上げるほど、背丈が高くなるという。',{
    sprite:'art/shidaidaka-sprite.webp',
    portrait:'art/shidaidaka-portrait.webp',
    portraitAlt:'石見の薄暗い山道にそびえる、笠をかぶった次第高'
  }],
  ['岡山県','温羅','鬼ノ城の山道','fire','oni','吉備津彦の伝説で語られる鬼。岩山の奥に潜む。',{
    sprite:'art/ura-sprite.webp',
    portrait:'art/ura-portrait.webp',
    portraitAlt:'鬼ノ城の門前で、手に炎をたたえた温羅'
  }],
  ['広島県','山本五郎左衛門','三次の怪屋敷','fire','court','三次を舞台にした稲生物怪録に登場する魔王。物怪たちを率い、稲生平太郎をおどかそうとする。',{
    sprite:'art/yamamoto-gorouzaemon-sprite.webp',
    portrait:'art/yamamoto-gorouzaemon-portrait.webp',
    portraitAlt:'三次の怪屋敷に現れた、黒と朱の装束をまとう山本五郎左衛門'
  }],
  ['山口県','夜走り','相島の夜の海','wind','ghost','相島の沖に現れる白帆の怪異。こちらの船に歩調を合わせるように走り、船乗りを惑わせる。',{
    sprite:'art/yobashiri-sprite.webp',
    portrait:'art/yobashiri-portrait.webp',
    portraitAlt:'月明かりの相島沖を白い帆で駆ける夜走り'
  }],
  ['徳島県','金長狸','小松島の社','earth','fox','阿波狸合戦の物語に登場する、仲間思いの狸。',{
    sprite:'art/kincho-sprite.webp',
    portrait:'art/kincho-portrait.webp',
    portraitAlt:'小松島の夕暮れの小径で、金色の葉を舞わせる金長狸'
  }],
  ['香川県','太三郎狸','屋島の山道','spirit','fox','屋島に伝わる狸の守り神がモチーフ。幻を操り、山道を訪れる旅人を試す。',{
    sprite:'art/tasaburo-sprite.webp',
    portrait:'art/tasaburo-portrait.webp',
    portraitAlt:'夕暮れの屋島の山道で、青緑の幻を灯す太三郎狸'
  }],
  ['愛媛県','牛鬼','宇和島の路地','fire','oni','宇和島の牛鬼をモチーフにした、巨大な角を持つ怪異。',{
    sprite:'art/ushioni-sprite.webp',
    portrait:'art/ushioni-portrait.webp',
    portraitAlt:'宇和島の提灯に照らされ、赤い胴と大きな角を見せる牛鬼'
  }],
  ['高知県','エンコウ','土佐の川原','water','frog','土佐の水辺にひそむ、河童の仲間。',{
    sprite:'art/enkou-sprite.webp',
    portrait:'art/enkou-portrait.webp',
    portraitAlt:'月明かりの土佐の川で、濡れた岩からこちらをうかがうエンコウ'
  }],
  ['福岡県','塗り壁','筑前の夜道','earth','oni','夜道で旅人の行く手をふさぐ、壁のような怪異。',{
    sprite:'art/nurikabe-sprite.webp',
    portrait:'art/nurikabe-portrait.webp',
    portraitAlt:'月明かりの筑前の夜道をふさぐ、苔むした塗り壁'
  }],
  ['佐賀県','鍋島の化け猫','佐賀の古屋敷','spirit','fox','鍋島の化け猫騒動にちなむ、古屋敷に潜む猫。',{
    sprite:'art/nabeshima-neko-sprite.webp',
    portrait:'art/nabeshima-neko-portrait.webp',
    portraitAlt:'佐賀の古屋敷で金色の目を光らせる、二尾の鍋島の化け猫'
  }],
  ['長崎県','海坊主','霧の入江','water','ghost','霧の海で舟に近づき、柄杓を貸してくれとせがむ怪異。',{
    sprite:'art/umibozu-sprite.webp',
    portrait:'art/umibozu-portrait.webp',
    portraitAlt:'霧の入江で海から姿を現し、柄杓を持つ海坊主'
  }],
  ['熊本県','アマビエ','肥後の浜辺','water','dragon','肥後の海に現れたという伝承が残る、鱗を持つ怪異。',{
    sprite:'art/amabie-sprite.webp',
    portrait:'art/amabie-portrait.webp',
    portraitAlt:'月明かりの肥後の浜辺に浮かぶ、青緑の鱗と三本のひれを持つアマビエ'
  }],
  ['大分県','馬鬼','久住の草原','spirit','oni','久住に伝わる馬の怪異。草原を駆けるひづめの音が、夕暮れに響く。',{
    sprite:'art/umaoni-sprite.webp',
    portrait:'art/umaoni-portrait.webp',
    portraitAlt:'夕暮れの久住の草原で青白いたてがみをなびかせる馬鬼'
  }],
  ['宮崎県','ひょうすべ','日向の川淵','water','frog','川の淵にすむ小さな水の妖怪。人を見かけると、相撲を取ろうと誘う。',{
    sprite:'art/hyosube-sprite.webp',
    portrait:'art/hyosube-portrait.webp',
    portraitAlt:'日向の川淵で手を差し出す、赤茶色の毛に覆われたひょうすべ'
  }],
  ['鹿児島県','ケンムン','奄美の森','wind','frog','奄美の森に伝わるいたずら好きの怪異。',{
    sprite:'art/kenmun-sprite.webp',
    portrait:'art/kenmun-portrait.webp',
    portraitAlt:'月明かりの奄美の森で、木の根から飛び降りるケンムン'
  }],
  ['沖縄県','キジムナー','ガジュマルの森','fire','ghost','ガジュマルに住むとされる、赤い髪の木の精。',{
    sprite:'art/kijimuna-sprite.webp',
    portrait:'art/kijimuna-portrait.webp',
    portraitAlt:'夕暮れの沖縄でガジュマルの根にしゃがむ、赤い髪のキジムナー'
  }]
];
const world = entries.map(([place,name,zone,element,shape,lore,art],id) => ({
  id,place,name,zone,element,shape,lore,art,region:regions[[6,13,22,29,34,38,46].findIndex(end=>id<=end)]
}));
function creatureArt(slug,portraitAlt) {
  return {sprite:'art/'+slug+'-sprite.webp',portrait:'art/'+slug+'-portrait.webp',portraitAlt};
}
const starter = {id:47,name:'灯狐',place:'旅のはじまり',element:'fire',shape:'fox',lore:'旅人の行く先を、小さな尾の火で照らす狐。',
  signature:{name:'灯火',cost:1,description:'敵に火属性ダメージ'},
  art:creatureArt('akari-fox','夜明けの山道を尾の灯で照らす、朱色の首輪をつけた灯狐')
};
const foxEvolutions = [
  {...starter,id:71,name:'銀狐',evolvesAt:10,
    lore:'旅で霊力を蓄え、毛並みが銀色に変わった狐。白銀の尾に青い狐火を灯す。',
    signature:{name:'銀の狐火',cost:1,weakensCounter:true,description:'火属性ダメージ＋反撃を30％軽減'},
    art:creatureArt('silver-fox','雪の参道で青い狐火を尾に灯す銀狐')},
  {...starter,id:72,name:'九尾の狐',evolvesAt:20,
    lore:'九本の尾に狐火を宿す、灯狐の最終形態。旅で培った霊力が炎となって舞う。',
    signature:{name:'九尾焔',cost:2,powerScale:1.45,description:'敵に大きな火属性ダメージ'},
    art:creatureArt('nine-tailed-fox','月夜の社で九本の尾を広げる白金色の九尾の狐')}
];
const legacyCommonEntries = [
  ['提灯お化け','火の灯った古い提灯が、風もないのにふわふわと漂う。','fire','flame','chochin-obake','雨宿りの軒下に浮かぶ、内側から橙色に光る提灯お化け'],
  ['からかさ小僧','一本足で跳ねる古い傘。後ろから旅人を驚かす。','wind','ghost'],
  ['苔の精','苔むした石の間に隠れる、小さな森の精。','earth','leaf','moss-spirit','木漏れ日を浴びた苔むす石の間から顔を出す苔の精'],
  ['しずくスライム','水滴が集まって生まれた、ぷるぷると弾む生き物。','water','slime','shizuku-slime','雨上がりの川辺で弾む、泡を閉じ込めた水色のしずくスライム'],
  ['迷い火','夜道でふいに現れ、道しるべのように揺れる。','spirit','flame','mayoi-bi','霧の夜道の分かれ道に浮かぶ、紫と青緑の迷い火'],
  ['木霊','山で音を返して遊ぶ、木々の間に住む精。','wind','leaf','kodama','夕暮れの大樹の根元に立つ、紅葉を頭にのせた木霊'],
  ['骨武者','錆びた鎧のすき間で、霊の光がちらつく。','spirit','oni','hone-musha','古い峠に立ち、錆びた鎧の奥から緑の霊火をのぞかせる骨武者'],
  ['影蜘蛛','足音を立てずに石陰を渡る、大きな蜘蛛。','earth','spider','kage-gumo','月明かりの石段に潜む、背に白い三日月模様を持つ影蜘蛛'],
  ['小鬼','角を振りかざして、仲間にいたずらを仕掛ける。','fire','oni','ko-oni','夕暮れの山の社でやんちゃな笑みを浮かべる、赤い肌の小鬼'],
  ['霧フクロウ','霧の中でも道を見失わず、音もなく羽ばたく。','wind','bird','kiri-owl','朝霧の杉林を音もなく飛ぶ、銀灰色の霧フクロウ'],
  ['水蛇','澄んだ流れにまぎれて泳ぐ、鱗の青い蛇。','water','dragon','mizu-hebi','澄んだ山の流れから頭をもたげる、青い鱗の水蛇'],
  ['石ゴーレム','崩れかけた石垣の岩が集まって動き出した。','earth','oni','ishi-golem','夕暮れの崩れた石垣から起き上がる、胸に琥珀色の亀裂が光る石ゴーレム']
];
const legacyCommonCreatures = legacyCommonEntries.map(([name,lore,element,shape,slug,portraitAlt],index)=>({
  id:world.length+1+index,name,lore,element,shape,place:'道中のあやかし',legacy:true,
  art:slug ? creatureArt(slug,portraitAlt) : undefined
}));
const commonCreatures = [
  [63,'以津真天','夜空を飛び、「いつまで」と鳴く怪鳥。','wind','bird','itsumade','月夜の屋根の上を飛ぶ、赤茶色の翼の以津真天'],
  [64,'河童','頭に水をたたえた皿を持つ、水辺のいたずら者。','water','frog','kappa','水しぶきの上がる川辺にしゃがむ河童'],
  [65,'口裂け女','夜道で声をかけてくる、赤いコートに白いマスクの怪異。','spirit','ghost','kuchisake-onna','雨上がりの住宅街に立つ、白いマスクと赤いコートの口裂け女'],
  [66,'ろくろ首','夜になると首がするすると伸びる。行灯の陰から旅人をのぞき込む。','spirit','ghost','rokurokubi','宿の行灯のそばで首を長く伸ばすろくろ首'],
  [67,'猫又','二つに分かれた尻尾を持つ化け猫。青い火を連れて歩く。','spirit','fox','nekomata','夜の古寺で二本の尻尾を立てる、灰色の猫又'],
  [68,'ツチノコ','ずんぐりした胴と短い尾を持つ、山道の不思議な蛇。','earth','dragon','tsuchinoko','山道の落ち葉の間から顔を出す、太い胴のツチノコ'],
  [69,'一つ目小僧','大きな一つ目を持つ小僧。提灯を手に夕暮れの道を歩く。','spirit','ghost','hitotsume-kozo','暮れかけた寺の門前で提灯を手にする一つ目小僧'],
  [70,'火車','炎をまとう車輪とともに夜道を駆ける、猫の姿の怪異。','fire','flame','kasha','雨の夜道を燃える車輪とともに駆ける黒猫の火車'],
  [49,'唐傘小僧','古い唐傘が化けた妖怪。一つ目と長い舌をのぞかせ、一本足で跳ねる。','wind','ghost','karakasa-kozo','雨の路地で下駄を履いた一本足で跳ねる唐傘小僧']
].map(([id,name,lore,element,shape,slug,portraitAlt])=>({
  id,name,lore,element,shape,place:'道中のあやかし',
  art:creatureArt(slug,portraitAlt)
}));
const nurarihyon = {
  id:73,name:'ぬらりひょん',place:'道中のあやかし',element:'spirit',shape:'court',rare:true,
  lore:'夕暮れどきに人家へするりと入り込み、家の主のようにくつろぐ、神出鬼没のあやかし。',
  art:creatureArt('nurarihyon','行灯のともる座敷で扇を手にくつろぐぬらりひょん')
};
const nurarihyonChance = 0.02;
const bossStage = 2;
const creatures = [...world,starter,...legacyCommonCreatures];
for (const creature of [...commonCreatures,...foxEvolutions,nurarihyon]) creatures[creature.id] = creature;
const roadsideEnemies = ['河童','ツチノコ','一つ目小僧','唐傘小僧'];
const openingEnemies = commonCreatures.filter(creature=>roadsideEnemies.includes(creature.name));
const secondEnemies = commonCreatures.filter(creature=>!roadsideEnemies.includes(creature.name));
function drawExpeditionEnemies() {
  const first = openingEnemies[Math.floor(Math.random()*openingEnemies.length)];
  const roll = Math.random();
  if(roll<nurarihyonChance) return [first.id,nurarihyon.id];
  const normalRoll = (roll-nurarihyonChance)/(1-nurarihyonChance);
  const second = secondEnemies[Math.floor(normalRoll*secondEnemies.length)];
  return [first.id,second.id];
}
// Use the original encounter order when continuing an expedition saved before random draws.
function expeditionEnemy(location,stage) {
  if(stage===bossStage) return world[location];
  if(stage===0) return openingEnemies[location%openingEnemies.length];
  return secondEnemies[(location+3)%secondEnemies.length];
}
function legacyExpeditionEnemyId(location,stage) {
  const index=stage===0?(location+Math.floor(location/6))%6:6+(location*5+Math.floor(location/4)+3)%6;
  return legacyCommonCreatures[index].id;
}

const finalBosses = [
  {id:60,name:'菅原道真',reading:'すがわらのみちざね',title:'雷鳴の天神',element:'wind',shape:'court',
    lore:'雷を呼ぶときは、次の一撃に備えよう。',move:'天雷落とし',
    art:{sprite:'art/michizane-sprite.webp?v=onryo',portrait:'art/michizane-portrait.webp?v=onryo',
      portraitAlt:'白梅と紫電をまとい、衣の裾が霊気にほどける菅原道真'} },
  {id:61,name:'平将門',reading:'たいらのまさかど',title:'鉄壁の武者',element:'earth',shape:'armor',
    lore:'構えた相手には、弱点を突く術が通る。',move:'逆風の太刀',
    art:{sprite:'art/masakado-sprite.webp?v=onryo',portrait:'art/masakado-portrait.webp?v=onryo',
      portraitAlt:'砕けた鎧が宙に浮き、土煙から現れる平将門'} },
  {id:62,name:'崇徳上皇',reading:'すとくじょうこう',title:'讃岐の大怨霊',element:'spirit',shape:'crown',
    lore:'呪いで術力を奪う。狙われた仲間を防御させよう。',move:'讃岐の呪詛',
    art:{sprite:'art/sutoku-sprite.webp?v=onryo',portrait:'art/sutoku-portrait.webp?v=onryo',
      portraitAlt:'朱い月と舞う経文を背に、白装束が黒い霊気にほどける崇徳上皇'} }
];

// 妖怪ID順に、攻撃力・防御力・術力・すばやさの基礎値を設定する。
const baseStats = [
  [10, 9, 14, 15], // コロポックル
  [11, 11, 15, 10], // 赤舌
  [9, 10, 16, 13], // 座敷わらし
  [14, 16, 11, 8], // タンコロリン
  [17, 13, 11, 11], // なまはげ
  [9, 11, 18, 13], // 雪女
  [14, 12, 16, 9], // 黒塚
  [15, 15, 12, 12], // 夜刀神
  [12, 13, 16, 10], // 百目鬼
  [10, 18, 12, 9], // 分福茶釜
  [11, 9, 15, 16], // 夜道怪
  [15, 11, 11, 13], // 手長婆
  [10, 9, 17, 14], // お岩さん
  [15, 14, 17, 10], // 五頭龍
  [13, 13, 15, 12], // 団三郎狸
  [11, 12, 16, 11], // クタべ
  [17, 13, 9, 12], // 猿鬼
  [10, 11, 16, 14], // 人魚
  [14, 17, 11, 10], // 蟹坊主
  [13, 11, 17, 14], // 鬼女紅葉
  [18, 14, 12, 11], // 両面宿儺
  [18, 18, 10, 7], // だいだらぼっち
  [13, 10, 16, 16], // 磯天狗
  [12, 14, 17, 13], // 一目連
  [16, 16, 11, 12], // 三上山の大百足
  [15, 10, 14, 17], // 鞍馬天狗
  [18, 13, 13, 12], // 茨木童子
  [10, 13, 18, 11], // 長壁姫
  [17, 16, 9, 9], // 一本だたら
  [12, 9, 15, 18], // 八咫烏
  [13, 12, 15, 11], // 七尋女房
  [16, 15, 10, 10], // 次第高
  [19, 17, 10, 8], // 温羅
  [14, 13, 18, 12], // 山本五郎左衛門
  [12, 10, 14, 17], // 夜走り
  [14, 13, 14, 12], // 金長狸
  [11, 15, 17, 10], // 太三郎狸
  [18, 15, 11, 10], // 牛鬼
  [13, 11, 12, 15], // エンコウ
  [11, 19, 10, 8], // 塗り壁
  [14, 10, 15, 16], // 鍋島の化け猫
  [15, 17, 14, 9], // 海坊主
  [9, 12, 17, 12], // アマビエ
  [16, 12, 13, 15], // 馬鬼
  [14, 12, 11, 12], // ひょうすべ
  [12, 10, 14, 16], // ケンムン
  [11, 10, 15, 16], // キジムナー
  [14, 12, 14, 13], // 灯狐
  [10, 10, 15, 12], // 提灯お化け
  [12, 10, 14, 14], // 唐傘小僧
  [9, 16, 11, 8], // 苔の精
  [9, 13, 12, 10], // しずくスライム
  [9, 8, 17, 16], // 迷い火
  [10, 11, 15, 13], // 木霊
  [15, 15, 11, 10], // 骨武者
  [13, 11, 12, 16], // 影蜘蛛
  [15, 10, 10, 13], // 小鬼
  [11, 9, 14, 17], // 霧フクロウ
  [13, 10, 13, 15], // 水蛇
  [16, 18, 9, 7], // 石ゴーレム
  [15, 13, 20, 15], // 菅原道真
  [20, 19, 12, 10], // 平将門
  [13, 15, 21, 13], // 崇徳上皇
  [15, 11, 15, 16], // 以津真天
  [13, 13, 12, 13], // 河童
  [15, 10, 14, 15], // 口裂け女
  [12, 11, 16, 12], // ろくろ首
  [14, 10, 15, 19], // 猫又
  [12, 16, 11, 9], // ツチノコ
  [9, 10, 15, 14], // 一つ目小僧
  [16, 12, 16, 15], // 火車
  [17, 14, 17, 16], // 銀狐
  [21, 16, 22, 18], // 九尾の狐
  [15, 15, 20, 16], // ぬらりひょん
];
