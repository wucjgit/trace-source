import { useState, useEffect } from 'react'

// 动态生成日期
function useDates() {
  const [dates, setDates] = useState({
    batchNo: '--',
    prodDate: '--',
    expDate: '--',
    packDate: '--',
    inspectDate: '--',
    layDate: '--'
  })

  useEffect(() => {
    const today = new Date()
    const format = d => d.toISOString().split('T')[0]
    
    const layDate = new Date(today)
    layDate.setDate(today.getDate() - 2)
    
    const packDate = new Date(today)
    packDate.setDate(today.getDate() - 1)
    
    const expDate = new Date(today)
    expDate.setDate(today.getDate() + 30)
    
    const batch = 'LY' + today.toISOString().slice(0, 10).replace(/-/g, '') + '001'
    
    setDates({
      batchNo: batch,
      prodDate: format(packDate),
      expDate: format(expDate),
      packDate: format(packDate),
      inspectDate: format(packDate),
      layDate: format(layDate)
    })
  }, [])

  return dates
}

export default function App() {
  const [modalOpen, setModalOpen] = useState(false)
  const [modalType, setModalType] = useState(null)
  const dates = useDates()

  const showModal = (type) => {
    setModalType(type)
    setModalOpen(true)
  }

  const closeModal = () => {
    setModalOpen(false)
  }

  const modalTitle = modalType === 'cert' ? '质检证书' : '企业资质'
  const modalBody = modalType === 'cert' 
    ? (
      <>
        <div className="bg-slate-100 rounded-lg h-48 flex items-center justify-center mb-3">
          <svg className="w-12 h-12 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
          </svg>
        </div>
        <p>本批次产品已通过国家权威机构检测，大肠杆菌、沙门氏菌等致病菌均未检出，重金属及农兽药残留符合国家安全标准。</p>
        <p className="mt-2 text-xs text-slate-400">认证编号：SGS-2026-XXXXX</p>
      </>
    )
    : (
      <>
        <div className="bg-slate-100 rounded-lg h-48 flex items-center justify-center mb-3">
          <svg className="w-12 h-12 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/>
          </svg>
        </div>
        <p><strong>广西白杨树农牧科技有限公司</strong></p>
        <p className="mt-2">法定代表人：王勇</p>
        <p>成立日期：2024年05月13日</p>
        <p>住所：广西壮族自治区贵港市平南县大新镇大新村狼狗冲</p>
      </>
    )

  return (
    <div className="max-w-md mx-auto bg-white h-full flex flex-col relative overflow-hidden shadow-2xl">
      <div className="flex-1 overflow-y-auto relative no-scrollbar">
        <div className="absolute top-0 left-0 right-0 h-52 gradient-bg rounded-b-[2rem] z-0"></div>

        {/* Header */}
        <header className="relative z-10 px-5 pt-8 pb-6">
          <div className="flex justify-between items-start">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <svg className="w-5 h-5 text-white/90" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                </svg>
                <span className="text-white/90 text-sm font-medium">官方正品认证</span>
              </div>
              <h1 className="text-white text-2xl font-bold">广西白杨树农牧科技有限公司</h1>
              <p className="text-white/70 text-sm mt-1">源自自然 · 品质可溯</p>
            </div>
            <div className="bg-white/20 backdrop-blur-md rounded-full p-2">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
              </svg>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="relative z-10 px-4 space-y-4 pb-6">
          {/* 产品卡片 */}
          <section className="bg-white rounded-2xl card-shadow p-5 animate-slide-up">
            <div className="flex gap-4">
              <div className="w-28 h-28 rounded-xl overflow-hidden bg-slate-100 flex-shrink-0">
                <img src="https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=400&h=400&fit=crop" alt="土鸡蛋" className="w-full h-full object-cover"/>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="bg-emerald-100 text-emerald-700 text-xs px-2 py-0.5 rounded-full font-medium">散养</span>
                  <span className="bg-amber-100 text-amber-700 text-xs px-2 py-0.5 rounded-full font-medium">初生蛋</span>
                </div>
                <h2 className="text-lg font-bold text-slate-900">30枚装 农家散养土鸡蛋</h2>
                <p className="text-slate-500 text-sm mt-1">谷物喂养 · 林间散养</p>
                <div className="flex items-center gap-3 mt-2 text-xs text-slate-400">
                  <span>30枚/盒 · 约1.5kg</span>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 mt-4 pt-4 border-t border-slate-100">
              <div className="bg-slate-50 rounded-lg p-3">
                <span className="text-slate-400 text-xs">产品批次</span>
                <p className="text-slate-800 font-medium text-sm">{dates.batchNo}</p>
              </div>
              <div className="bg-slate-50 rounded-lg p-3">
                <span className="text-slate-400 text-xs">生产日期</span>
                <p className="text-slate-800 font-medium text-sm">{dates.prodDate}</p>
              </div>
              <div className="bg-slate-50 rounded-lg p-3">
                <span className="text-slate-400 text-xs">产地</span>
                <p className="text-slate-800 font-medium text-sm">广西贵港市平南县</p>
              </div>
              <div className="bg-slate-50 rounded-lg p-3">
                <span className="text-slate-400 text-xs">保质期至</span>
                <p className="text-slate-800 font-medium text-sm">{dates.expDate}</p>
              </div>
            </div>
          </section>

          {/* 溯源时间轴 */}
          <section className="bg-white rounded-2xl card-shadow p-5 animate-slide-up" style={{animationDelay: '0.1s'}}>
            <div className="flex items-center gap-2 mb-4">
              <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"/>
              </svg>
              <h3 className="text-lg font-bold text-slate-900">溯源档案</h3>
            </div>

            <div className="relative pl-4">
              <div className="absolute left-1.5 top-2 bottom-8 w-0.5 bg-emerald-100"></div>
              
              <div className="relative pb-6">
                <div className="absolute left-0 top-1 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white shadow"></div>
                <div className="pl-6">
                  <div className="flex justify-between items-start">
                    <span className="text-sm font-bold text-slate-800">扫码查验</span>
                    <span className="text-xs text-emerald-600 font-medium">刚刚</span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">经查验，此商品为绿源生态农场正品，请放心食用。</p>
                </div>
              </div>

              <div className="relative pb-6">
                <div className="absolute left-0 top-1 w-3 h-3 bg-emerald-200 rounded-full border-2 border-white"></div>
                <div className="pl-6">
                  <div className="flex justify-between items-start">
                    <span className="text-sm font-bold text-slate-700">分拣包装</span>
                    <span className="text-xs text-slate-400">{dates.packDate}</span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">紫外线杀菌、人工光检、称重分级后装盒。</p>
                </div>
              </div>

              <div className="relative pb-6">
                <div className="absolute left-0 top-1 w-3 h-3 bg-emerald-200 rounded-full border-2 border-white"></div>
                <div className="pl-6">
                  <div className="flex justify-between items-start">
                    <span className="text-sm font-bold text-slate-700">品质检验</span>
                    <span className="text-xs text-slate-400">{dates.inspectDate}</span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">批次抽检合格，无沙门氏菌，抗生素残留为零。</p>
                </div>
              </div>

              <div className="relative">
                <div className="absolute left-0 top-1 w-3 h-3 bg-emerald-200 rounded-full border-2 border-white"></div>
                <div className="pl-6">
                  <div className="flex justify-between items-start">
                    <span className="text-sm font-bold text-slate-700">基地产蛋</span>
                    <span className="text-xs text-slate-400">{dates.layDate}</span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">产自绿源生态农场一号基地，自然环境优越。</p>
                  <img src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&h=300&fit=crop" className="w-full h-24 object-cover rounded-lg mt-2"/>
                </div>
              </div>
            </div>
          </section>

          {/* 农场介绍 */}
          <section className="bg-white rounded-2xl card-shadow p-5 animate-slide-up" style={{animationDelay: '0.2s'}}>
            <div className="flex items-center gap-2 mb-4">
              <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
              <h3 className="text-lg font-bold text-slate-900">养殖基地</h3>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-emerald-50 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-800">广西壮族自治区贵港市平南县</p>
                  <p className="text-xs text-slate-500">大新镇大新村狼狗冲</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-emerald-50 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-800">养殖周期 180天以上</p>
                  <p className="text-xs text-slate-500">自然生长，不催熟</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-emerald-50 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-800">有机认证</p>
                  <p className="text-xs text-slate-500">通过绿色食品认证</p>
                </div>
              </div>
            </div>
          </section>

          {/* 温馨提示 */}
          <section className="bg-amber-50 rounded-xl p-4 border border-amber-100 animate-slide-up" style={{animationDelay: '0.3s'}}>
            <div className="flex gap-3">
              <svg className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
              <div className="text-sm text-amber-800">
                <p className="font-medium mb-1">保存建议</p>
                <p className="text-xs leading-relaxed">鸡蛋表面有天然保护膜，食用前请勿水洗。建议放置于冰箱冷藏室（4℃左右）保存，以保持最佳口感。</p>
              </div>
            </div>
          </section>

          {/* 底部按钮 */}
          <div className="flex gap-3 pt-2 animate-slide-up" style={{animationDelay: '0.4s'}}>
            <button onClick={() => showModal('cert')} className="flex-1 bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 py-3 rounded-xl text-sm font-medium flex items-center justify-center transition-colors">
              <svg className="w-4 h-4 mr-2 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
              </svg>
              质检证书
            </button>
            <button onClick={() => showModal('company')} className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-xl text-sm font-medium flex items-center justify-center shadow-lg shadow-emerald-600/20 transition-colors">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/>
              </svg>
              企业资质
            </button>
          </div>

          <div className="text-center pt-4 pb-safe">
            <p className="text-xs text-slate-400">广西白杨树农牧科技有限公司</p>
          </div>
        </main>
      </div>

      {/* 弹窗 */}
      <div id="modal" className={`fixed inset-0 z-50 items-end sm:items-center justify-center p-0 sm:p-4 ${modalOpen ? 'flex' : 'hidden'}`}>
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={closeModal}></div>
        <div id="modal-content" className={`relative bg-white w-full sm:max-w-sm sm:rounded-2xl rounded-t-2xl p-5 transform transition-transform duration-300 ${modalOpen ? 'translate-y-0' : 'translate-y-full'}`}>
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-slate-800">{modalTitle}</h3>
            <button onClick={closeModal} className="p-1 text-slate-400 hover:text-slate-600">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/>
              </svg>
            </button>
          </div>
          <div className="text-sm text-slate-600">{modalBody}</div>
          <button onClick={closeModal} className="w-full mt-4 bg-emerald-600 text-white py-3 rounded-xl font-medium">我知道了</button>
        </div>
      </div>
    </div>
  )
}
