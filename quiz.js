'use strict';
const QUIZ_BANK = [
 {
  "id": "q001",
  "category": "品種",
  "question": "シャブリの白ワインの主要品種は？",
  "answer": "シャルドネ",
  "options": [
   "シャルドネ",
   "リースリング",
   "メルロー",
   "ソーヴィニヨン・ブラン"
  ],
  "explanation": "シャブリはシャルドネから造られる白ワインです。"
 },
 {
  "id": "q002",
  "category": "品種",
  "question": "赤い果実の香りと比較的穏やかなタンニンが典型的な品種は？",
  "answer": "ピノ・ノワール",
  "options": [
   "ピノ・ノワール",
   "タナ",
   "カベルネ・ソーヴィニヨン",
   "ネッビオーロ"
  ],
  "explanation": "ピノ・ノワールは淡い色調と赤系果実、酸味が典型的です。"
 },
 {
  "id": "q003",
  "category": "品種",
  "question": "ボルドー左岸の赤で重要な黒ブドウは？",
  "answer": "カベルネ・ソーヴィニヨン",
  "options": [
   "カベルネ・ソーヴィニヨン",
   "ガメイ",
   "バルベーラ",
   "グルナッシュ"
  ],
  "explanation": "左岸ではカベルネ・ソーヴィニヨンが主要な役割を担います。"
 },
 {
  "id": "q004",
  "category": "品種",
  "question": "ボルドー右岸の赤で特に重要な黒ブドウは？",
  "answer": "メルロー",
  "options": [
   "メルロー",
   "ガメイ",
   "ピノ・ノワール",
   "サンジョヴェーゼ"
  ],
  "explanation": "右岸ではメルロー主体のワインが多く見られます。"
 },
 {
  "id": "q005",
  "category": "品種",
  "question": "モーゼルの代表的な白ブドウは？",
  "answer": "リースリング",
  "options": [
   "リースリング",
   "ヴィオニエ",
   "マルサンヌ",
   "甲州"
  ],
  "explanation": "リースリングは高い酸味を保ちやすく、辛口から甘口まで造られます。"
 },
 {
  "id": "q006",
  "category": "品種",
  "question": "サンセールの白の品種は？",
  "answer": "ソーヴィニヨン・ブラン",
  "options": [
   "ソーヴィニヨン・ブラン",
   "シュナン・ブラン",
   "シャルドネ",
   "ピノ・グリ"
  ],
  "explanation": "サンセールの白はソーヴィニヨン・ブランです。"
 },
 {
  "id": "q007",
  "category": "品種",
  "question": "バローロの品種は？",
  "answer": "ネッビオーロ",
  "options": [
   "ネッビオーロ",
   "ドルチェット",
   "バルベーラ",
   "コルヴィーナ"
  ],
  "explanation": "ネッビオーロは酸味とタンニンが豊かです。"
 },
 {
  "id": "q008",
  "category": "品種",
  "question": "キャンティの中心品種は？",
  "answer": "サンジョヴェーゼ",
  "options": [
   "サンジョヴェーゼ",
   "テンプラニーリョ",
   "マルベック",
   "シラー"
  ],
  "explanation": "サンジョヴェーゼはトスカーナを代表する黒ブドウです。"
 },
 {
  "id": "q009",
  "category": "品種",
  "question": "ボージョレの赤の代表品種は？",
  "answer": "ガメイ",
  "options": [
   "ガメイ",
   "メルロー",
   "シラー",
   "タナ"
  ],
  "explanation": "ガメイは果実味のある赤ワインを生みます。"
 },
 {
  "id": "q010",
  "category": "品種",
  "question": "北ローヌの赤を代表する品種は？",
  "answer": "シラー",
  "options": [
   "シラー",
   "グルナッシュ",
   "ピノ・ノワール",
   "マルベック"
  ],
  "explanation": "シラーには黒系果実や黒胡椒を思わせる香りが現れることがあります。"
 },
 {
  "id": "q011",
  "category": "品種",
  "question": "リオハの赤で中心となる品種は？",
  "answer": "テンプラニーリョ",
  "options": [
   "テンプラニーリョ",
   "ネッビオーロ",
   "ガメイ",
   "タナ"
  ],
  "explanation": "テンプラニーリョはスペインの代表的な黒ブドウです。"
 },
 {
  "id": "q012",
  "category": "品種",
  "question": "アルゼンチンのメンドーサを代表する黒ブドウは？",
  "answer": "マルベック",
  "options": [
   "マルベック",
   "ピノタージュ",
   "ガメイ",
   "バルベーラ"
  ],
  "explanation": "メンドーサはマルベックで有名です。"
 },
 {
  "id": "q013",
  "category": "品種",
  "question": "南アフリカで生まれたピノ・ノワールとサンソーの交配品種は？",
  "answer": "ピノタージュ",
  "options": [
   "ピノタージュ",
   "シラー",
   "メルロー",
   "カルメネール"
  ],
  "explanation": "ピノタージュは南アフリカを代表する交配品種です。"
 },
 {
  "id": "q014",
  "category": "品種",
  "question": "ヴーヴレの主要品種は？",
  "answer": "シュナン・ブラン",
  "options": [
   "シュナン・ブラン",
   "ミュスカデ",
   "リースリング",
   "ヴィオニエ"
  ],
  "explanation": "シュナン・ブランは高い酸味を持ち、幅広いスタイルになります。"
 },
 {
  "id": "q015",
  "category": "品種",
  "question": "コンドリューの白の品種は？",
  "answer": "ヴィオニエ",
  "options": [
   "ヴィオニエ",
   "シャルドネ",
   "アリゴテ",
   "セミヨン"
  ],
  "explanation": "ヴィオニエは桃や花を思わせる芳香が特徴的です。"
 },
 {
  "id": "q016",
  "category": "品種",
  "question": "ソーテルヌの甘口白で重要な品種は？",
  "answer": "セミヨン",
  "options": [
   "セミヨン",
   "ピノ・ノワール",
   "ガメイ",
   "サンジョヴェーゼ"
  ],
  "explanation": "セミヨンは貴腐の影響を受けた甘口ワインに使われます。"
 },
 {
  "id": "q017",
  "category": "品種",
  "question": "リアス・バイシャスを代表する白ブドウは？",
  "answer": "アルバリーニョ",
  "options": [
   "アルバリーニョ",
   "ヴェルデホ",
   "パロミノ",
   "マカベオ"
  ],
  "explanation": "アルバリーニョは酸味と柑橘・核果系の香りで知られます。"
 },
 {
  "id": "q018",
  "category": "品種",
  "question": "山梨県を代表する日本の白ワイン用品種は？",
  "answer": "甲州",
  "options": [
   "甲州",
   "マスカット・ベーリーA",
   "ピノタージュ",
   "タナ"
  ],
  "explanation": "甲州は比較的繊細な香味を持つ白ワインになります。"
 },
 {
  "id": "q019",
  "category": "品種",
  "question": "チリを代表する黒ブドウの一つで、青いハーブ香が出ることがあるのは？",
  "answer": "カルメネール",
  "options": [
   "カルメネール",
   "ガメイ",
   "ネッビオーロ",
   "ドルチェット"
  ],
  "explanation": "カルメネールはチリで広く知られる品種です。"
 },
 {
  "id": "q020",
  "category": "品種",
  "question": "オーストリアを代表する白ブドウは？",
  "answer": "グリューナー・ヴェルトリーナー",
  "options": [
   "グリューナー・ヴェルトリーナー",
   "パロミノ",
   "コルヴィーナ",
   "タナ"
  ],
  "explanation": "柑橘や白胡椒を思わせる香りが典型例です。"
 },
 {
  "id": "q021",
  "category": "産地",
  "question": "シャブリはどの地方？",
  "answer": "ブルゴーニュ",
  "options": [
   "ブルゴーニュ",
   "ボルドー",
   "ローヌ",
   "アルザス"
  ],
  "explanation": "シャブリはブルゴーニュ北部に位置します。"
 },
 {
  "id": "q022",
  "category": "産地",
  "question": "ポイヤックはどの地方？",
  "answer": "ボルドー",
  "options": [
   "ボルドー",
   "ロワール",
   "シャンパーニュ",
   "ジュラ"
  ],
  "explanation": "ポイヤックはボルドーのメドックにあります。"
 },
 {
  "id": "q023",
  "category": "産地",
  "question": "サンセールはどの地方？",
  "answer": "ロワール",
  "options": [
   "ロワール",
   "ローヌ",
   "プロヴァンス",
   "ボルドー"
  ],
  "explanation": "サンセールはロワール上流域の産地です。"
 },
 {
  "id": "q024",
  "category": "産地",
  "question": "バローロはイタリアのどの州？",
  "answer": "ピエモンテ",
  "options": [
   "ピエモンテ",
   "トスカーナ",
   "ヴェネト",
   "シチリア"
  ],
  "explanation": "バローロはピエモンテのランゲ地方にあります。"
 },
 {
  "id": "q025",
  "category": "産地",
  "question": "キャンティ・クラシコはどの州？",
  "answer": "トスカーナ",
  "options": [
   "トスカーナ",
   "プーリア",
   "ピエモンテ",
   "シチリア"
  ],
  "explanation": "フィレンツェとシエナの間に広がる産地です。"
 },
 {
  "id": "q026",
  "category": "産地",
  "question": "アマローネ・デッラ・ヴァルポリチェッラはどの州？",
  "answer": "ヴェネト",
  "options": [
   "ヴェネト",
   "トスカーナ",
   "ラツィオ",
   "ウンブリア"
  ],
  "explanation": "ヴァルポリチェッラはヴェローナ周辺です。"
 },
 {
  "id": "q027",
  "category": "産地",
  "question": "エトナのワイン産地はどこ？",
  "answer": "シチリア",
  "options": [
   "シチリア",
   "サルデーニャ",
   "ピエモンテ",
   "ロンバルディア"
  ],
  "explanation": "エトナ火山の斜面にブドウ畑が広がります。"
 },
 {
  "id": "q028",
  "category": "産地",
  "question": "リオハはどの国？",
  "answer": "スペイン",
  "options": [
   "スペイン",
   "ポルトガル",
   "フランス",
   "イタリア"
  ],
  "explanation": "リオハはスペイン北部の代表的産地です。"
 },
 {
  "id": "q029",
  "category": "産地",
  "question": "ドウロはどの国？",
  "answer": "ポルトガル",
  "options": [
   "ポルトガル",
   "スペイン",
   "ドイツ",
   "オーストリア"
  ],
  "explanation": "ドウロはポートワインとスティルワインで知られます。"
 },
 {
  "id": "q030",
  "category": "産地",
  "question": "モーゼルは主にどの国のワイン産地？",
  "answer": "ドイツ",
  "options": [
   "ドイツ",
   "イタリア",
   "ギリシャ",
   "スペイン"
  ],
  "explanation": "ドイツのモーゼルはリースリングの名産地です。"
 },
 {
  "id": "q031",
  "category": "産地",
  "question": "ヴァッハウはどの国？",
  "answer": "オーストリア",
  "options": [
   "オーストリア",
   "ドイツ",
   "フランス",
   "ポルトガル"
  ],
  "explanation": "ドナウ川沿いのオーストリアの産地です。"
 },
 {
  "id": "q032",
  "category": "産地",
  "question": "ナパ・ヴァレーは米国のどの州？",
  "answer": "カリフォルニア",
  "options": [
   "カリフォルニア",
   "オレゴン",
   "ワシントン",
   "ニューヨーク"
  ],
  "explanation": "ナパはカリフォルニア北部の有名産地です。"
 },
 {
  "id": "q033",
  "category": "産地",
  "question": "ウィラメット・ヴァレーは米国のどの州？",
  "answer": "オレゴン",
  "options": [
   "オレゴン",
   "カリフォルニア",
   "ニューヨーク",
   "テキサス"
  ],
  "explanation": "オレゴンの代表的なピノ・ノワール産地です。"
 },
 {
  "id": "q034",
  "category": "産地",
  "question": "マールボロはどの国？",
  "answer": "ニュージーランド",
  "options": [
   "ニュージーランド",
   "オーストラリア",
   "南アフリカ",
   "チリ"
  ],
  "explanation": "ニュージーランド南島の代表的産地です。"
 },
 {
  "id": "q035",
  "category": "産地",
  "question": "セントラル・オタゴはどの国？",
  "answer": "ニュージーランド",
  "options": [
   "ニュージーランド",
   "アルゼンチン",
   "南アフリカ",
   "オーストリア"
  ],
  "explanation": "南島内陸部のピノ・ノワールで有名です。"
 },
 {
  "id": "q036",
  "category": "産地",
  "question": "バロッサ・ヴァレーはどの国？",
  "answer": "オーストラリア",
  "options": [
   "オーストラリア",
   "ニュージーランド",
   "チリ",
   "米国"
  ],
  "explanation": "南オーストラリア州のシラーズの名産地です。"
 },
 {
  "id": "q037",
  "category": "産地",
  "question": "メンドーサはどの国？",
  "answer": "アルゼンチン",
  "options": [
   "アルゼンチン",
   "チリ",
   "ウルグアイ",
   "スペイン"
  ],
  "explanation": "アンデス山脈東側の主要ワイン産地です。"
 },
 {
  "id": "q038",
  "category": "産地",
  "question": "マイポ・ヴァレーはどの国？",
  "answer": "チリ",
  "options": [
   "チリ",
   "アルゼンチン",
   "南アフリカ",
   "オーストラリア"
  ],
  "explanation": "チリ中央部のカベルネ・ソーヴィニヨンで有名です。"
 },
 {
  "id": "q039",
  "category": "産地",
  "question": "ステレンボッシュはどの国？",
  "answer": "南アフリカ",
  "options": [
   "南アフリカ",
   "オーストラリア",
   "ポルトガル",
   "米国"
  ],
  "explanation": "南アフリカの西ケープ州の産地です。"
 },
 {
  "id": "q040",
  "category": "産地",
  "question": "勝沼は日本のどの県？",
  "answer": "山梨県",
  "options": [
   "山梨県",
   "長野県",
   "北海道",
   "山形県"
  ],
  "explanation": "勝沼は甲州などのワイン産地として知られます。"
 },
 {
  "id": "q041",
  "category": "テロワール",
  "question": "同一品種・同程度の収量なら冷涼な条件で一般に保たれやすいのは？",
  "answer": "酸味",
  "options": [
   "酸味",
   "残糖の多さ",
   "樽香",
   "泡"
  ],
  "explanation": "冷涼な条件では酸の減少が比較的緩やかな傾向があります。"
 },
 {
  "id": "q042",
  "category": "テロワール",
  "question": "暖かい条件で成熟が進むと一般に増えやすい果汁成分は？",
  "answer": "糖分",
  "options": [
   "糖分",
   "樽由来のバニリン",
   "二酸化炭素",
   "食塩"
  ],
  "explanation": "糖が蓄積し、発酵次第でアルコール度数にも影響します。"
 },
 {
  "id": "q043",
  "category": "テロワール",
  "question": "標高の高い畑で一般に期待できる効果は？",
  "answer": "気温が低くなりやすい",
  "options": [
   "気温が低くなりやすい",
   "必ず甘口になる",
   "必ず樽香が強まる",
   "必ず赤ワインになる"
  ],
  "explanation": "標高は気温に影響しますが、日照や斜面なども重要です。"
 },
 {
  "id": "q044",
  "category": "テロワール",
  "question": "日較差が大きく夜が涼しい場合に期待できることは？",
  "answer": "酸の維持",
  "options": [
   "酸の維持",
   "糖が一切増えない",
   "発酵が畑で完了する",
   "樽香が生まれる"
  ],
  "explanation": "涼しい夜は酸の消耗を抑える一因になります。"
 },
 {
  "id": "q045",
  "category": "テロワール",
  "question": "海の近くで海洋の影響が強い地域の一般的傾向は？",
  "answer": "気温の変動が緩和される",
  "options": [
   "気温の変動が緩和される",
   "必ず乾燥する",
   "必ず霜がない",
   "必ず塩味がする"
  ],
  "explanation": "海は温度変化を緩和しやすい一方、湿度にも影響します。"
 },
 {
  "id": "q046",
  "category": "テロワール",
  "question": "大陸性気候で一般に見られやすいのは？",
  "answer": "季節間の気温差が大きい",
  "options": [
   "季節間の気温差が大きい",
   "年間気温が一定",
   "雨が一切降らない",
   "海風が必ず強い"
  ],
  "explanation": "海の緩和作用が小さい内陸では季節差が大きくなりやすいです。"
 },
 {
  "id": "q047",
  "category": "テロワール",
  "question": "北半球で同条件の南向き斜面は北向き斜面より一般に？",
  "answer": "日射を受けやすい",
  "options": [
   "日射を受けやすい",
   "日射がゼロになる",
   "標高が必ず高い",
   "降水が必ず多い"
  ],
  "explanation": "斜面の方角は日射と成熟に影響します。"
 },
 {
  "id": "q048",
  "category": "テロワール",
  "question": "排水性の良い土壌で起こりやすいのは？",
  "answer": "余分な水が抜けやすい",
  "options": [
   "余分な水が抜けやすい",
   "常に根が水没する",
   "発酵が不要になる",
   "必ず甘口になる"
  ],
  "explanation": "排水性は根の水分環境に関係します。"
 },
 {
  "id": "q049",
  "category": "テロワール",
  "question": "適度な水分ストレスがブドウ樹に与えうる影響は？",
  "answer": "過剰な枝葉の成長を抑える",
  "options": [
   "過剰な枝葉の成長を抑える",
   "必ず樹を枯らす",
   "品種が変わる",
   "樽香が生じる"
  ],
  "explanation": "適度なら栄養成長を抑えることがありますが、過度な乾燥は有害です。"
 },
 {
  "id": "q050",
  "category": "テロワール",
  "question": "開花期の低温や大雨で起こりうるのは？",
  "answer": "結実不良",
  "options": [
   "結実不良",
   "ワインの樽熟成",
   "瓶内二次発酵",
   "必ず収量増加"
  ],
  "explanation": "開花・結実は気象の影響を受けます。"
 },
 {
  "id": "q051",
  "category": "テロワール",
  "question": "収穫直前の強い雨で懸念されるのは？",
  "answer": "腐敗や果汁の希釈",
  "options": [
   "腐敗や果汁の希釈",
   "必ず糖度上昇",
   "必ずタンニン消失",
   "必ず貴腐化"
  ],
  "explanation": "雨は病害や品質へのリスクになります。"
 },
 {
  "id": "q052",
  "category": "テロワール",
  "question": "春霜が特に問題となる理由は？",
  "answer": "新芽を傷め収量を減らすため",
  "options": [
   "新芽を傷め収量を減らすため",
   "樽を冷やすため",
   "瓶の泡を増やすため",
   "品種名が変わるため"
  ],
  "explanation": "萌芽後の霜は若い組織に被害を与えます。"
 },
 {
  "id": "q053",
  "category": "テロワール",
  "question": "ブドウ畑の風が適度に吹く利点の一つは？",
  "answer": "葉や果房が乾きやすくなる",
  "options": [
   "葉や果房が乾きやすくなる",
   "必ず糖度がゼロになる",
   "土壌が必ず石灰質になる",
   "果皮がなくなる"
  ],
  "explanation": "通風は湿気を減らし病害リスクを抑える一因です。"
 },
 {
  "id": "q054",
  "category": "テロワール",
  "question": "シャブリで有名な地質は？",
  "answer": "キンメリッジアンの石灰質・泥灰質",
  "options": [
   "キンメリッジアンの石灰質・泥灰質",
   "純粋な花崗岩のみ",
   "サンゴ砂のみ",
   "泥炭のみ"
  ],
  "explanation": "シャブリの代表的な畑には石灰質・泥灰質の地層があります。"
 },
 {
  "id": "q055",
  "category": "テロワール",
  "question": "モーゼルの急斜面でよく知られる岩石は？",
  "answer": "粘板岩",
  "options": [
   "粘板岩",
   "大理石のみ",
   "サンゴ礁",
   "岩塩"
  ],
  "explanation": "粘板岩の斜面はモーゼルの象徴的な景観です。"
 },
 {
  "id": "q056",
  "category": "テロワール",
  "question": "ボルドーのメドックでよく知られる土壌は？",
  "answer": "砂利質",
  "options": [
   "砂利質",
   "永久凍土",
   "泥炭のみ",
   "岩塩のみ"
  ],
  "explanation": "砂利質土壌は排水性や蓄熱に関係します。"
 },
 {
  "id": "q057",
  "category": "テロワール",
  "question": "エトナのブドウ畑を特徴づける地質は？",
  "answer": "火山性土壌",
  "options": [
   "火山性土壌",
   "永久凍土",
   "サンゴ礁のみ",
   "岩塩層のみ"
  ],
  "explanation": "火山の噴出物に由来する土壌が見られます。"
 },
 {
  "id": "q058",
  "category": "テロワール",
  "question": "土壌のミネラルとワインの「ミネラル感」の関係は？",
  "answer": "単純な直接移行とは断定できない",
  "options": [
   "単純な直接移行とは断定できない",
   "石灰岩の味がそのまま移る",
   "必ず塩味になる",
   "土壌だけで全香味が決まる"
  ],
  "explanation": "ミネラル感は複合的な官能表現で、地質との関係を単純化できません。"
 },
 {
  "id": "q059",
  "category": "テロワール",
  "question": "ヴィンテージによる味の差を生む要因の一つは？",
  "answer": "その年の生育期の天候",
  "options": [
   "その年の生育期の天候",
   "ラベルの色だけ",
   "瓶の形だけ",
   "店の住所だけ"
  ],
  "explanation": "年ごとの気温・降水などが成熟や収穫に影響します。"
 },
 {
  "id": "q060",
  "category": "テロワール",
  "question": "テロワールの説明として最も適切なのは？",
  "answer": "気候・土壌・地形などと人の営みの関係",
  "options": [
   "気候・土壌・地形などと人の営みの関係",
   "ブドウ品種名そのもの",
   "アルコール度数だけ",
   "瓶の価格だけ"
  ],
  "explanation": "土地の自然条件と栽培などの人の営みがワインの個性に関係します。"
 },
 {
  "id": "q061",
  "category": "逆引き",
  "question": "冷涼なブルゴーニュ北部、シャルドネ、高い酸味という手掛かりに合う産地は？",
  "answer": "シャブリ",
  "options": [
   "シャブリ",
   "バロッサ",
   "リオハ",
   "メンドーサ"
  ],
  "explanation": "シャブリが最も整合します。ただし味だけで産地は断定できません。"
 },
 {
  "id": "q062",
  "category": "逆引き",
  "question": "ドイツの川沿い急斜面、粘板岩、リースリングなら？",
  "answer": "モーゼル",
  "options": [
   "モーゼル",
   "メドック",
   "バローロ",
   "ナパ"
  ],
  "explanation": "モーゼルが典型的な組み合わせです。"
 },
 {
  "id": "q063",
  "category": "逆引き",
  "question": "南島、ソーヴィニヨン・ブラン、パッションフルーツやハーブ香なら？",
  "answer": "マールボロ",
  "options": [
   "マールボロ",
   "モーゼル",
   "トスカーナ",
   "ドウロ"
  ],
  "explanation": "マールボロの典型的スタイルの一つです。"
 },
 {
  "id": "q064",
  "category": "逆引き",
  "question": "ピエモンテ、ネッビオーロ、バラや強いタンニンなら？",
  "answer": "バローロ",
  "options": [
   "バローロ",
   "ボージョレ",
   "サンセール",
   "シャブリ"
  ],
  "explanation": "バローロの典型的な組み合わせです。"
 },
 {
  "id": "q065",
  "category": "逆引き",
  "question": "トスカーナ、サンジョヴェーゼ、赤いチェリーと酸味なら？",
  "answer": "キャンティ",
  "options": [
   "キャンティ",
   "バロッサ",
   "ナパ",
   "モーゼル"
  ],
  "explanation": "キャンティはサンジョヴェーゼ主体です。"
 },
 {
  "id": "q066",
  "category": "逆引き",
  "question": "フランス、ガメイ、軽やかな赤系果実の赤なら？",
  "answer": "ボージョレ",
  "options": [
   "ボージョレ",
   "シャブリ",
   "ソーテルヌ",
   "サンセールの白"
  ],
  "explanation": "ボージョレが代表例です。"
 },
 {
  "id": "q067",
  "category": "逆引き",
  "question": "ローヌ北部、シラー、黒胡椒や黒系果実なら？",
  "answer": "コート・ロティ",
  "options": [
   "コート・ロティ",
   "シャブリ",
   "ヴーヴレ",
   "バローロ"
  ],
  "explanation": "コート・ロティはシラー主体の赤で知られます。"
 },
 {
  "id": "q068",
  "category": "逆引き",
  "question": "ローヌ北部、ヴィオニエ、桃や花の白なら？",
  "answer": "コンドリュー",
  "options": [
   "コンドリュー",
   "ポイヤック",
   "バローロ",
   "リオハの赤"
  ],
  "explanation": "コンドリューはヴィオニエの白です。"
 },
 {
  "id": "q069",
  "category": "逆引き",
  "question": "ロワール、シュナン・ブラン、高い酸味と多様な甘辛度なら？",
  "answer": "ヴーヴレ",
  "options": [
   "ヴーヴレ",
   "メドック",
   "バロッサ",
   "ブルネッロ"
  ],
  "explanation": "ヴーヴレでは辛口から甘口、発泡まで造られます。"
 },
 {
  "id": "q070",
  "category": "逆引き",
  "question": "スペイン北西部、大西洋の影響、アルバリーニョなら？",
  "answer": "リアス・バイシャス",
  "options": [
   "リアス・バイシャス",
   "リオハ",
   "ドウロ",
   "バローロ"
  ],
  "explanation": "リアス・バイシャスはガリシアの産地です。"
 },
 {
  "id": "q071",
  "category": "逆引き",
  "question": "アンデス東側の高標高の畑、マルベックなら？",
  "answer": "メンドーサ",
  "options": [
   "メンドーサ",
   "モーゼル",
   "シャブリ",
   "ヴァッハウ"
  ],
  "explanation": "メンドーサは高標高の畑とマルベックで有名です。"
 },
 {
  "id": "q072",
  "category": "逆引き",
  "question": "南オーストラリア、熟した黒系果実のシラーズなら？",
  "answer": "バロッサ・ヴァレー",
  "options": [
   "バロッサ・ヴァレー",
   "サンセール",
   "モーゼル",
   "シャブリ"
  ],
  "explanation": "バロッサは豊かな果実味のシラーズで知られます。"
 },
 {
  "id": "q073",
  "category": "逆引き",
  "question": "カリフォルニア、カベルネ・ソーヴィニヨン主体の濃厚な赤なら？",
  "answer": "ナパ・ヴァレー",
  "options": [
   "ナパ・ヴァレー",
   "シャブリ",
   "ヴーヴレ",
   "モーゼル"
  ],
  "explanation": "ナパの代表的な赤のスタイルです。"
 },
 {
  "id": "q074",
  "category": "逆引き",
  "question": "オレゴン、比較的冷涼、ピノ・ノワールなら？",
  "answer": "ウィラメット・ヴァレー",
  "options": [
   "ウィラメット・ヴァレー",
   "メンドーサ",
   "マイポ",
   "バロッサ"
  ],
  "explanation": "ウィラメットはピノ・ノワールで知られます。"
 },
 {
  "id": "q075",
  "category": "逆引き",
  "question": "オーストリア、ドナウ川沿い、グリューナー・ヴェルトリーナーなら？",
  "answer": "ヴァッハウ",
  "options": [
   "ヴァッハウ",
   "ボージョレ",
   "リオハ",
   "ナパ"
  ],
  "explanation": "ヴァッハウの代表的な品種です。"
 },
 {
  "id": "q076",
  "category": "逆引き",
  "question": "ボルドー、貴腐、セミヨン主体の甘口白なら？",
  "answer": "ソーテルヌ",
  "options": [
   "ソーテルヌ",
   "ポイヤック",
   "サンセールの赤",
   "バローロ"
  ],
  "explanation": "ソーテルヌは貴腐甘口白の代表産地です。"
 },
 {
  "id": "q077",
  "category": "逆引き",
  "question": "シチリアの火山斜面、ネレッロ・マスカレーゼなら？",
  "answer": "エトナ",
  "options": [
   "エトナ",
   "キャンティ",
   "バローロ",
   "ソアーヴェ"
  ],
  "explanation": "エトナの赤で重要な品種です。"
 },
 {
  "id": "q078",
  "category": "逆引き",
  "question": "ヴェネト、陰干ししたブドウ、濃厚な辛口赤なら？",
  "answer": "アマローネ",
  "options": [
   "アマローネ",
   "シャブリ",
   "モスカート・ダスティ",
   "サンセール"
  ],
  "explanation": "アマローネは陰干ししたブドウから造られる赤です。"
 },
 {
  "id": "q079",
  "category": "逆引き",
  "question": "ポルトガル北部、急斜面、酒精強化甘口のポートなら？",
  "answer": "ドウロ",
  "options": [
   "ドウロ",
   "モーゼル",
   "バロッサ",
   "マールボロ"
  ],
  "explanation": "ドウロはポートワインの産地です。"
 },
 {
  "id": "q080",
  "category": "逆引き",
  "question": "山梨、甲州、繊細な白ワインなら？",
  "answer": "勝沼",
  "options": [
   "勝沼",
   "ナパ",
   "リオハ",
   "エトナ"
  ],
  "explanation": "勝沼は甲州の代表的な産地です。"
 },
 {
  "id": "q081",
  "category": "基礎・ペアリング",
  "question": "ワインのタンニンを主に感じる感覚は？",
  "answer": "口の中の渋み・収れん感",
  "options": [
   "口の中の渋み・収れん感",
   "甘味そのもの",
   "泡の刺激だけ",
   "香りだけ"
  ],
  "explanation": "タンニンは唾液のタンパク質と相互作用し収れん感を生みます。"
 },
 {
  "id": "q082",
  "category": "基礎・ペアリング",
  "question": "ワインの残糖とは？",
  "answer": "発酵後に残る糖分",
  "options": [
   "発酵後に残る糖分",
   "樽の木材量",
   "果皮の色素量",
   "瓶の重量"
  ],
  "explanation": "残糖は甘さに関わりますが酸味などでも感じ方が変わります。"
 },
 {
  "id": "q083",
  "category": "基礎・ペアリング",
  "question": "アルコール発酵で酵母が主に糖から作るものは？",
  "answer": "エタノールと二酸化炭素",
  "options": [
   "エタノールと二酸化炭素",
   "塩と水だけ",
   "タンニンと樽香",
   "酒石酸のみ"
  ],
  "explanation": "酵母は糖を代謝してアルコールと二酸化炭素を生じます。"
 },
 {
  "id": "q084",
  "category": "基礎・ペアリング",
  "question": "マロラクティック発酵で主に変換される酸は？",
  "answer": "リンゴ酸から乳酸",
  "options": [
   "リンゴ酸から乳酸",
   "乳酸から塩酸",
   "酒石酸から糖",
   "クエン酸から塩"
  ],
  "explanation": "リンゴ酸が乳酸に変わり、酸味が穏やかになることがあります。"
 },
 {
  "id": "q085",
  "category": "基礎・ペアリング",
  "question": "樽熟成で現れることがある香りは？",
  "answer": "バニラやトースト",
  "options": [
   "バニラやトースト",
   "必ず生魚",
   "必ず食塩",
   "必ず青りんご"
  ],
  "explanation": "オーク材や焼き具合に由来する香りが出ることがあります。"
 },
 {
  "id": "q086",
  "category": "基礎・ペアリング",
  "question": "赤ワインの色素の主な由来は？",
  "answer": "黒ブドウの果皮",
  "options": [
   "黒ブドウの果皮",
   "瓶の色",
   "樽の金具",
   "酵母だけ"
  ],
  "explanation": "果皮の色素が醸造中に抽出されます。"
 },
 {
  "id": "q087",
  "category": "基礎・ペアリング",
  "question": "オレンジワインの一般的な造り方は？",
  "answer": "白ブドウを果皮と接触させて醸造",
  "options": [
   "白ブドウを果皮と接触させて醸造",
   "オレンジ果汁だけを発酵",
   "赤と白を必ず混ぜる",
   "赤ワインを加熱する"
  ],
  "explanation": "白ブドウの果皮接触によって色や渋みが生まれます。"
 },
 {
  "id": "q088",
  "category": "基礎・ペアリング",
  "question": "伝統方式のスパークリングワインの泡を生む工程は？",
  "answer": "瓶内二次発酵",
  "options": [
   "瓶内二次発酵",
   "樽での酸化のみ",
   "収穫時の雨",
   "果皮の圧搾だけ"
  ],
  "explanation": "瓶内で二次発酵を行い二酸化炭素を閉じ込めます。"
 },
 {
  "id": "q089",
  "category": "基礎・ペアリング",
  "question": "ヴィンテージが通常示すのは？",
  "answer": "ブドウの収穫年",
  "options": [
   "ブドウの収穫年",
   "購入年",
   "瓶を開けた年",
   "樽の製造年"
  ],
  "explanation": "ヴィンテージは通常ブドウの収穫年です。"
 },
 {
  "id": "q090",
  "category": "基礎・ペアリング",
  "question": "ボディとは主に何を表す？",
  "answer": "口中で感じる重さや厚み",
  "options": [
   "口中で感じる重さや厚み",
   "瓶の重さ",
   "色の名前",
   "産地の面積"
  ],
  "explanation": "アルコールや成分のバランスなどが口中の厚みに関わります。"
 },
 {
  "id": "q091",
  "category": "基礎・ペアリング",
  "question": "余韻とは何を指す？",
  "answer": "飲んだ後に続く香味",
  "options": [
   "飲んだ後に続く香味",
   "抜栓前の香りだけ",
   "ボトルの形",
   "収穫からの年数"
  ],
  "explanation": "飲み込んだ後などに残る香味の持続です。"
 },
 {
  "id": "q092",
  "category": "基礎・ペアリング",
  "question": "白ワインを極端に冷やした場合に起こりうるのは？",
  "answer": "香りが感じにくくなる",
  "options": [
   "香りが感じにくくなる",
   "必ず糖が増える",
   "アルコールが消える",
   "品種が変わる"
  ],
  "explanation": "低温では香りが立ちにくく感じられることがあります。"
 },
 {
  "id": "q093",
  "category": "基礎・ペアリング",
  "question": "甘いデザートに辛口ワインを合わせると一般に起こりうるのは？",
  "answer": "ワインの酸味や苦味が目立つ",
  "options": [
   "ワインの酸味や苦味が目立つ",
   "必ずワインが甘く感じる",
   "アルコールがなくなる",
   "泡が必ず生じる"
  ],
  "explanation": "食べ物の甘さとの対比でワインの甘味や果実味が弱く感じられる場合があります。"
 },
 {
  "id": "q094",
  "category": "基礎・ペアリング",
  "question": "塩味のある料理はワインの苦味や渋味をどう感じさせることがある？",
  "answer": "穏やかに感じさせる",
  "options": [
   "穏やかに感じさせる",
   "必ず強める",
   "必ず消滅させる",
   "必ず泡に変える"
  ],
  "explanation": "塩味は苦味や収れん感の知覚を和らげることがあります。"
 },
 {
  "id": "q095",
  "category": "基礎・ペアリング",
  "question": "旨味の強い料理はワインにどんな影響を与える場合がある？",
  "answer": "苦味や渋味を目立たせる",
  "options": [
   "苦味や渋味を目立たせる",
   "必ず甘くする",
   "必ず香りを増す",
   "必ず酸を化学的に消す"
  ],
  "explanation": "旨味はワインの苦味などを強める場合があります。塩味等との組み合わせにもよります。"
 },
 {
  "id": "q096",
  "category": "基礎・ペアリング",
  "question": "辛い料理と高アルコールのワインでは何が起こりうる？",
  "answer": "辛さが強く感じられる",
  "options": [
   "辛さが強く感じられる",
   "必ず辛味が消える",
   "糖が増える",
   "ワインが発泡する"
  ],
  "explanation": "アルコールは辛味の刺激を強めることがあります。"
 },
 {
  "id": "q097",
  "category": "基礎・ペアリング",
  "question": "脂のある料理に酸味のあるワインを合わせる狙いは？",
  "answer": "口中をさっぱり感じさせる",
  "options": [
   "口中をさっぱり感じさせる",
   "必ず脂を化学分解する",
   "ワインの糖を増やす",
   "樽香を消す"
  ],
  "explanation": "酸味と脂のコントラストで軽快に感じられることがあります。"
 },
 {
  "id": "q098",
  "category": "基礎・ペアリング",
  "question": "同じワインで料理の影響を比較する方法は？",
  "answer": "単体と料理の後を同温度で比べる",
  "options": [
   "単体と料理の後を同温度で比べる",
   "毎回別のワインにする",
   "温度も品種も同時に変える",
   "ラベルだけを見る"
  ],
  "explanation": "条件をなるべく揃えると変化を観察しやすくなります。"
 },
 {
  "id": "q099",
  "category": "基礎・ペアリング",
  "question": "ペアリングでワインが水っぽく感じたときの適切な記録は？",
  "answer": "料理前後の香り・酸味・果実味の変化",
  "options": [
   "料理前後の香り・酸味・果実味の変化",
   "料理が原因だと断定する",
   "ワインの産地を変更する",
   "必ず欠陥と判断する"
  ],
  "explanation": "主観的な変化を記録し、原因は仮説として検討します。"
 },
 {
  "id": "q100",
  "category": "基礎・ペアリング",
  "question": "ラベル写真からAIが推定した味わいと自分の感想が異なる場合は？",
  "answer": "両者を区別して記録する",
  "options": [
   "両者を区別して記録する",
   "自分の感想を必ず消す",
   "AIを常に正解とする",
   "ヴィンテージを変更する"
  ],
  "explanation": "一般的特徴と実際の体験は異なりうるため、区別が大切です。"
 }
];
const QUIZ_KEY='wine-cellar-quiz-v1';
const quizIds=new Set(QUIZ_BANK.map(q=>q.id));
const quizCategories=[...new Set(QUIZ_BANK.map(q=>q.category))];
function quizNormalize(raw){const out={};if(!raw||typeof raw!=='object')return out;for(const id of quizIds){const v=raw[id];if(v&&Number.isSafeInteger(v.attempts)&&v.attempts>0&&Number.isSafeInteger(v.correct)&&v.correct>=0&&v.correct<=v.attempts&&typeof v.lastCorrect==='boolean'&&Number.isFinite(v.updated)&&v.updated>=0)out[id]={attempts:v.attempts,correct:v.correct,lastCorrect:v.lastCorrect,updated:v.updated};}return out;}
let quizProgress={};let quizStorageOK=true;
try{quizProgress=quizNormalize(JSON.parse(localStorage.getItem(QUIZ_KEY)||'{}'));}catch(e){quizStorageOK=false;}
function quizPersist(){try{localStorage.setItem(QUIZ_KEY,JSON.stringify(quizProgress));quizStorageOK=true;}catch(e){quizStorageOK=false;} }
function quizMerge(raw){const incoming=quizNormalize(raw);for(const [k,v] of Object.entries(incoming)){if(!quizProgress[k]||v.updated>quizProgress[k].updated)quizProgress[k]=v;}quizPersist();quizSummary();}
function quizShuffle(arr){const a=[...arr];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
const personalFields={country:['国',['フランス','イタリア','スペイン','ドイツ','日本','チリ','オーストラリア']],region:['産地',['ブルゴーニュ','ボルドー','ロワール','ピエモンテ','トスカーナ','モーゼル','ナパ・ヴァレー']],grape:['品種',['シャルドネ','リースリング','メルロー','ピノ・ノワール','シラー','甲州','ネッビオーロ']],type:['種類',['赤','白','ロゼ','スパークリング','オレンジ','その他']],vintage:['ヴィンテージ',['2019','2020','2021','2022','2023','2024','2025','NV']]};
function quizPersonal(list){const questions=[];const text=v=>typeof v==='string'?v.trim():'';for(const r of list){if(!text(r.name))continue;for(const [key,[label,defaults]] of Object.entries(personalFields)){const answer=text(r[key]);if(!answer)continue;const pool=[...new Set([...list.map(x=>text(x[key])),...defaults])].filter(v=>v&&v!==answer);if(pool.length<3)continue;const ident=[r.name,r.date?`（飲んだ日：${r.date}）`:'',r.producer?`／${r.producer}`:''].join('');questions.push({id:'personal:'+r.id+':'+key,category:'マイワイン',question:`「${ident}」の記録上の${label}は？`,answer,options:[answer,...quizShuffle(pool).slice(0,3)],explanation:`保存した記録では${label}は「${answer}」です。記録内容をもとにした復習で、外部資料で正誤を確認したものではありません。`});}}return questions;}
let quizSession=null;
function quizSummary(){const values=Object.values(quizProgress),seen=values.length,wrong=values.filter(v=>!v.lastCorrect).length,total=values.reduce((s,v)=>s+v.attempts,0),correct=values.reduce((s,v)=>s+v.correct,0);const box=$('quizStats');box.replaceChildren();for(const [title,value] of [['挑戦済み',seen+' / 100'],['累計正答率',total?Math.round(correct/total*100)+'%':'—'],['要復習',wrong+' 問']]){const tile=node('div','quiz-stat');tile.append(node('small','',title),node('strong','',value));box.append(tile);}const detail=$('quizCategories');detail.replaceChildren();for(const c of quizCategories){const qs=QUIZ_BANK.filter(q=>q.category===c);const n=qs.filter(q=>quizProgress[q.id]?.lastCorrect===true).length;const line=node('div','quiz-category');line.append(node('span','',c),node('strong','',`${n} / 20`));const meter=node('progress');meter.max=20;meter.value=n;meter.setAttribute('aria-label',c+' 最新回答で正解した問題数');line.append(meter);detail.append(line);} $('quizStorageStatus').textContent=quizStorageOK?'学習履歴はこの端末に保存されます。マイワイン問題はセッションのみ集計。':'学習履歴を端末に保存できません。バックアップを利用してください。';}
function quizPool(mode){if(mode==='all')return QUIZ_BANK;if(mode==='wrong')return QUIZ_BANK.filter(q=>quizProgress[q.id]&&!quizProgress[q.id].lastCorrect);if(mode==='personal')return quizPersonal(records);return QUIZ_BANK.filter(q=>q.category===mode);}
function quizStart(){const mode=$('quizMode').value,pool=quizPool(mode);if(!pool.length){$('quizMessage').textContent=mode==='personal'?'ワインの産地・品種などを記録してからお試しください。': '復習対象がありません。まず基礎問題に挑戦してください。';return;}if(quizSession&&quizSession.index<quizSession.questions.length&&!confirm('現在のクイズを終了して新しく始めますか？'))return;const count=$('quizCount').value==='all'?pool.length:Number($('quizCount').value);quizSession={mode,questions:quizShuffle(pool).slice(0,count).map(q=>({...q,options:quizShuffle(q.options)})),index:0,answers:[],answered:false};$('quizMessage').textContent='';quizRender();}
function quizRender(){const box=$('quizPlay');box.replaceChildren();box.hidden=false;const s=quizSession;if(!s){box.hidden=true;return;}if(s.index>=s.questions.length){const n=s.answers.filter(x=>x.ok).length;box.append(node('p','eyebrow','SESSION COMPLETE'),node('h3','',`${n} / ${s.questions.length} 問正解`),node('p','',`正答率 ${Math.round(n/s.questions.length*100)}%`));const wrong=s.answers.filter(x=>!x.ok);if(wrong.length){const heading=node('h3','','間違えた問題');box.append(heading);for(const a of wrong){const d=node('div','quiz-review');d.append(node('strong','',a.q.question),node('p','',`あなたの回答：${a.chosen} ／ 正解：${a.q.answer}`),node('p','muted',a.q.explanation));box.append(d);}const retry=node('button','secondary','この回の間違いを再挑戦');retry.onclick=()=>{quizSession={mode:s.mode,questions:quizShuffle(wrong.map(a=>({...a.q,options:quizShuffle(a.q.options)}))),index:0,answers:[],answered:false};quizRender()};box.append(retry);}const again=node('button','primary','新しい問題を始める');again.onclick=quizStart;box.append(again);return;}
const q=s.questions[s.index];box.append(node('p','eyebrow',`${q.category}　${s.index+1} / ${s.questions.length}`));const meter=node('progress');meter.max=s.questions.length;meter.value=s.index+(s.answered?1:0);meter.setAttribute('aria-label','クイズ進捗');box.append(meter,node('h3','quiz-question',q.question));const answerList=node('div','quiz-options');const previous=s.answered?s.answers[s.answers.length-1]:null;for(const opt of q.options){const b=node('button','quiz-option',opt);b.type='button';if(previous){b.disabled=true;if(opt===q.answer){b.classList.add('quiz-correct');b.textContent='✓ '+opt;}else if(opt===previous.chosen){b.classList.add('quiz-incorrect');b.textContent='× '+opt;}}else b.onclick=()=>quizAnswer(opt);answerList.append(b);}box.append(answerList);if(previous){const result=node('div','quiz-feedback');result.setAttribute('role','status');result.append(node('strong','',previous.ok?'正解！':'不正解 — 正解：'+q.answer),node('p','',q.explanation));box.append(result);const next=node('button','primary',s.index+1===s.questions.length?'結果を見る':'次の問題へ');next.onclick=()=>{s.index++;s.answered=false;quizRender()};box.append(next);}}
function quizAnswer(chosen){const s=quizSession;if(!s||s.answered||s.index>=s.questions.length)return;const q=s.questions[s.index];if(!q.options.includes(chosen))return;const ok=chosen===q.answer;s.answers.push({q,chosen,ok});s.answered=true;if(quizIds.has(q.id)){const old=quizProgress[q.id]||{attempts:0,correct:0};quizProgress[q.id]={attempts:old.attempts+1,correct:old.correct+(ok?1:0),lastCorrect:ok,updated:Date.now()};quizPersist();}quizSummary();quizRender();}
function quizInit(){const mode=$('quizMode');for(const c of quizCategories){const option=node('option','',c);option.value=c;mode.append(option);} $('quizStart').onclick=quizStart; $('quizReset').onclick=()=>{if(!confirm('学習履歴だけを消去しますか？ワイン記録は消えません。'))return;quizProgress={};quizSession=null;quizPersist();quizSummary();quizRender();$('quizMessage').textContent='学習履歴を消去しました。';};quizSummary();}
