import React, { useState, useMemo } from 'react';
import { LineupCard, LineupData } from './components/LineupCard';
import { SearchIcon, GameIcon } from './components/Icons';

// --- Data extracted from PDF ---
const LINEUPS: LineupData[] = [
  {
    id: '1',
    title: '1. 賭狗 - 巴德',
    tags: ['賭狗', '3費'],
    code: '0232c35133501832e02f350373000000TFTSet16',
    strategies: [
      { text: '有海克斯強度很高', type: 'opening' },
      { text: '(熾天使擁抱，舉重訓練)', type: 'condition' },
      { text: '2-3D解鎖巴德(6等等)', type: 'cap' }
    ]
  },
  {
    id: '2',
    title: '2. 賭狗 - 達瑞文',
    tags: ['賭狗', '2費'],
    code: '0232f32333132402032233200000000TFTSet16',
    strategies: [
      { text: '開場有進達瑞文或是逆命，有鬼索散件', type: 'opening' },
      { text: '開場有進達瑞文或是逆命', type: 'opening' }
    ]
  },
  {
    id: '3',
    title: '3. 賭狗 - 維爾戈',
    tags: ['賭狗', '1費'],
    code: '0202400f01d02001e34c358357021000TFTSet16',
    strategies: [
      { text: '選到殞落亡者海克斯且有裝備', type: 'condition' },
      { text: '選到殞落亡者海克斯且有裝備', type: 'condition' }
    ]
  },
  {
    id: '4',
    title: '84 吃分陣 - 冰射 (可轉 95)',
    tags: ['運營', '84'],
    code: '0233f37003536134133635002a000000TFTSet16',
    strategies: [
      { text: '84 AD吃分陣容 後期絲滑轉成AD95', type: 'normal' }
    ]
  },
  {
    id: '5',
    title: '84 吃分陣 - 暗影島 (可轉 95)',
    tags: ['運營', '84'],
    code: '0202400f01d02032201e34c35735d021TFTSet16',
    strategies: [
      { text: '開局胡維爾戈可玩(二星有裝備)', type: 'condition' },
      { text: '需要早早解任務', type: 'condition' },
      { text: '解出瑟雷希可以轉95 維爾戈 克莉絲坦很爛後期可以換掉', type: 'cap' }
    ]
  },
  {
    id: '6',
    title: '3. 卡莎拚多多 (可轉 95)',
    tags: ['運營', '95'],
    code: '0234935534334b02501b33635d000000TFTSet16',
    strategies: [
      { text: '開局胡維爾戈可玩(二星有裝備)', type: 'condition' },
      { text: '95迫降陣容 後續可以轉梅爾或是AD95', type: 'normal' }
    ]
  },
  {
    id: '7',
    title: '4. 神諭麗珊卓',
    tags: ['運營'],
    code: '0233e03536134034135b35737335a000TFTSet16',
    strategies: [
      { text: '開場胡神諭可玩 吃分陣', type: 'opening' }
    ]
  },
  {
    id: '8',
    title: '5. 冰狼',
    tags: ['運營', '吃分'],
    code: '0233f34b34802036134036d00000000TFTSet16',
    strategies: [
      { text: '如果非艾有2可以選擇吃分的陣容', type: 'normal' }
    ]
  },
  {
    id: '9',
    title: '6. 殺戮 3C',
    tags: ['運營', '吃分'],
    code: '0232f35432402533236637235d000000TFTSet16',
    strategies: [
      { text: '開局有布雷爾姬亞娜可玩', type: 'opening' },
      { text: '如果可以開出三比爾過度的話 (只買船長跟妮口)', type: 'cap' },
      { text: '追出船長3可以吃雞', type: 'normal' },
      { text: '沒有的話上8裝備轉給劍魔 吃分陣', type: 'normal' }
    ]
  },
  {
    id: '10',
    title: '7. 虛空狙擊',
    tags: ['運營', '虛空'],
    code: '0232f35432402533236637235d000000TFTSet16',
    strategies: [
      { text: '開局有布雷爾姬亞娜可玩', type: 'opening' },
      { text: '如果可以開出三比爾過度的話 (只買船長跟妮口)', type: 'cap' },
      { text: '追出船長3可以吃雞', type: 'normal' },
      { text: '沒有的話上8裝備轉給劍魔 吃分陣', type: 'normal' }
    ]
  },
  {
    id: '11',
    title: '1. 95 大陣 - 比爾吉沃特變陣',
    tags: ['95', '大陣'],
    code: '0232232d33635b03435735d360373000TFTSet16',
    strategies: [
      { text: '開場進逆命快速解鎖三比爾', type: 'opening' },
      { text: '過度用高比爾 (商店只買泰坦，血量，裝備)', type: 'cap' },
      { text: '幸運金幣超重要看到必買', type: 'condition' }
    ]
  },
  {
    id: '12',
    title: '2. 95 大陣 - 暴龍 95',
    tags: ['95', '大陣'],
    code: '0202702032202532d03436000000000TFTSet16',
    strategies: [
      { text: '開局逆命三比爾過度', type: 'opening' },
      { text: '中期只買泰坦，葛雷夫，小妮口', type: 'cap' },
      { text: '皮爾托福低費都要留，一旦可以開出暴龍全上，開出後皮爾托福全賣轉陣', type: 'condition' }
    ]
  },
  {
    id: '13',
    title: '2. 梅爾 95 (可迫降)',
    tags: ['95', '迫降'],
    code: '0234334b02533234c33635b01935d000TFTSet16',
    strategies: [
      { text: '可用賽恩開出勒布朗過度', type: 'opening' },
      { text: '常規最強陣容，八等滴出安比薩解鎖梅爾再轉陣', type: 'condition' }
    ]
  },
  {
    id: '14',
    title: '3. AD 95 (可迫降)',
    tags: ['95', '迫降'],
    code: '0233f34b02036134035b358034357000TFTSet16',
    strategies: [
      { text: '物理開局 可以從冰射轉過來 前期可以艾歐過度', type: 'normal' }
    ]
  },
  {
    id: '15',
    title: '4. 伊克斯塔爾 95',
    tags: ['95'],
    code: '0234303534236134133636337335a000TFTSet16',
    strategies: [
      { text: '開場有三張一刻斯可玩', type: 'opening' },
      { text: '任務一律選擇好解的，不用看碎片', type: 'condition' },
      { text: '布洛克只要總層數伍佰就可以出 (代表可以提前收菜)', type: 'normal' }
    ]
  },
  {
    id: '16',
    title: '5. 奧術 95',
    tags: ['95', '奧術'],
    code: '0234302533d35635b03435d012000000TFTSet16',
    strategies: [
      { text: '約德爾過度或是大量錢 大連勝可選(蒂瑪西亞過度)', type: 'opening' },
      { text: '上8轉陣(二興蓋倫拉克絲別賣)', type: 'condition' },
      { text: '確定可以上9或是賣掉之後還有質量在追出賽勒斯', type: 'cap' }
    ]
  },
  {
    id: '17',
    title: '特定條件 - 虛空 (能上 10)',
    tags: ['特殊', '虛空'],
    code: '0235535435302536601b01636a373000TFTSet16',
    strategies: [
      { text: '超多經濟可以10等在考慮', type: 'condition' }
    ]
  },
  {
    id: '18',
    title: '特定條件 - 艾歐 (看特性)',
    tags: ['特殊', '艾歐'],
    code: '0237435101037035002a358357362000TFTSet16',
    strategies: [
      { text: '給錢 給經濟或是多普功可玩', type: 'condition' }
    ]
  },
  {
    id: '19',
    title: '3. 約德爾 (能控裝備)',
    tags: ['特殊', '約德爾'],
    code: '022e032136f32037003536e369000000TFTSet16',
    strategies: [
      { text: '除非可控裝備在考慮', type: 'condition' },
      { text: '玩這套就是要追小法跟飛斯三星', type: 'normal' }
    ]
  }
];

const CATEGORIES = ['全部', '賭狗', '運營', '95', '特殊'];

export default function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('全部');

  const filteredLineups = useMemo(() => {
    return LINEUPS.filter(lineup => {
      const matchesSearch = lineup.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            lineup.tags.some(t => t.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchesCategory = activeCategory === '全部' || lineup.tags.includes(activeCategory);
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, activeCategory]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-indigo-600 rounded-lg shadow-lg shadow-indigo-600/20">
                <GameIcon className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-cyan-600 bg-clip-text text-transparent">
                TFT 陣容大師
              </h1>
            </div>

            <div className="relative w-full md:w-96">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <SearchIcon className="h-5 w-5 text-slate-400" />
              </div>
              <input
                type="text"
                className="block w-full pl-10 pr-3 py-2 border border-slate-200 rounded-lg leading-5 bg-white placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 sm:text-sm text-slate-900 transition-colors shadow-sm"
                placeholder="搜尋陣容名稱或標籤..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          {/* Filter Bar */}
          <div className="mt-4 flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-all border ${
                  activeCategory === cat
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-600/20'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50 hover:text-indigo-600 hover:border-indigo-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Legend */}
        <div className="mb-8 flex flex-wrap gap-4 text-sm bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <span className="font-semibold text-slate-500 flex items-center">策略說明：</span>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-sm"></span>
            <span className="text-emerald-700 font-medium">開局優勢 / 過度</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500 shadow-sm"></span>
            <span className="text-rose-700 font-medium">必要條件 / 關鍵</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-fuchsia-500 shadow-sm"></span>
            <span className="text-fuchsia-700 font-medium">後期上限 / 轉陣</span>
          </div>
        </div>

        {/* Grid */}
        {filteredLineups.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredLineups.map((lineup) => (
              <LineupCard key={lineup.id} data={lineup} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-slate-400">
            <SearchIcon className="w-16 h-16 mb-4 opacity-10" />
            <p className="text-lg font-medium text-slate-500">沒有找到符合的陣容</p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 mt-auto">
        <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8 flex flex-col items-center text-slate-500 text-sm gap-2">
          <p>© 2024 TFT Lineup Master.</p>
        </div>
      </footer>
    </div>
  );
}